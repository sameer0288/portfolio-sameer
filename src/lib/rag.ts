/**
 * Retrieval-first portfolio RAG.
 *
 * Retrieval: BM25 over every knowledge chunk (title + aliases + text), plus a
 * boost when the question contains one of a chunk's alias phrases. No embedding
 * API, so it runs in-process in a few milliseconds and never invents facts.
 * Generation: the chat provider may hand the top passages to an LLM; without a
 * key the best passages are returned as the answer.
 */

export interface KnowledgeChunk {
  id: string;
  title: string;
  /** Phrases that should win over incidental mentions inside other answers. */
  aliases: string[];
  answer: string;
  /** Questions worth suggesting after this chunk is shown. */
  followUps?: string[];
}

export type RagConfidence = "high" | "medium" | "low";

export interface RagAnswer {
  content: string;
  sources: string[];
  confidence: RagConfidence;
  topScore: number;
  followUps: string[];
  /** Best passages in rank order, used as LLM grounding. */
  passages: KnowledgeChunk[];
}

const STOP_WORDS = new Set([
  "a", "an", "the", "and", "or", "to", "of", "for", "in", "on", "at", "is", "are", "was", "were", "what",
  "who", "how", "does", "do", "did", "me", "my", "his", "her", "about", "tell", "please", "can", "you",
  "your", "sameer", "ali", "i", "with", "from", "this", "that", "it", "be", "explain", "describe", "show",
  "give", "want", "know", "like", "just", "any", "there", "their", "into", "over", "has", "have", "had",
  "he", "she", "him", "s", "which", "where", "when", "why", "some", "much", "many", "more", "most", "all",
]);

export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9+.#]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Light stemming so "searches", "searching" and "search" match. */
function stem(token: string): string {
  if (token.length <= 4) return token;
  return token.replace(/(ing|ies|es|ed|s)$/, (m) => (m === "ies" ? "y" : ""));
}

export function contentTokens(value: string): string[] {
  return normalizeText(value)
    .split(" ")
    .map((t) => t.replace(/^\.+|\.+$/g, ""))
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token))
    .map(stem);
}

interface IndexedChunk {
  chunk: KnowledgeChunk;
  tf: Map<string, number>;
  length: number;
  aliasPhrases: string[];
  aliasWords: Set<string>;
}

export interface RagIndex {
  docs: IndexedChunk[];
  idf: Map<string, number>;
  avgLength: number;
}

const K1 = 1.4;
const B = 0.6;
const ALIAS_WEIGHT = 3; // alias/title tokens count three times in the document

export function buildIndex(chunks: KnowledgeChunk[]): RagIndex {
  const docs = chunks.map((chunk) => {
    const tokens = [
      ...Array(ALIAS_WEIGHT).fill(contentTokens(`${chunk.title} ${chunk.aliases.join(" ")}`)).flat(),
      ...contentTokens(chunk.answer),
    ];
    const tf = new Map<string, number>();
    for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
    return {
      chunk,
      tf,
      length: tokens.length,
      // Multi-word trigger phrases earn a large bonus, single-word triggers a small one.
      aliasPhrases: chunk.aliases.map(normalizeText).filter((a) => a.includes(" ")),
      aliasWords: new Set(chunk.aliases.filter((a) => !normalizeText(a).includes(" ")).flatMap(contentTokens)),
    };
  });

  const df = new Map<string, number>();
  for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);
  const n = docs.length;
  const idf = new Map<string, number>();
  for (const [t, f] of df) idf.set(t, Math.log(1 + (n - f + 0.5) / (f + 0.5)));

  const avgLength = docs.reduce((s, d) => s + d.length, 0) / Math.max(n, 1);
  return { docs, idf, avgLength };
}

function scoreDoc(query: string, queryTokens: string[], doc: IndexedChunk, index: RagIndex): number {
  let score = 0;
  for (const t of new Set(queryTokens)) {
    const f = doc.tf.get(t);
    if (!f) continue;
    const idf = index.idf.get(t) ?? 0;
    score += idf * ((f * (K1 + 1)) / (f + K1 * (1 - B + (B * doc.length) / index.avgLength)));
  }
  const normalizedQuery = ` ${normalizeText(query)} `;
  for (const phrase of doc.aliasPhrases) {
    if (normalizedQuery.includes(` ${phrase} `)) score += 4 + Math.min(phrase.length, 20) / 4;
  }
  for (const t of new Set(queryTokens)) {
    if (doc.aliasWords.has(t)) score += 2.5;
  }
  return score;
}

export function retrieve(query: string, index: RagIndex, k = 3): { chunk: KnowledgeChunk; score: number }[] {
  const queryTokens = contentTokens(query);
  return index.docs
    .map((doc) => ({ chunk: doc.chunk, score: scoreDoc(query, queryTokens, doc, index) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}

/** Kept for callers that score one chunk in isolation. */
export function scoreChunk(query: string, chunk: KnowledgeChunk): number {
  const index = buildIndex([chunk]);
  return scoreDoc(query, contentTokens(query), index.docs[0], index);
}

const HIGH = 6;
const LOW = 2.5;

export function answerFromIndex(query: string, index: RagIndex, fallback: string, defaultFollowUps: string[] = []): RagAnswer {
  const ranked = retrieve(query, index, 3);
  const [top, second] = ranked;

  if (!top || top.score < LOW) {
    return { content: fallback, sources: [], confidence: "low", topScore: top?.score ?? 0, followUps: defaultFollowUps, passages: [] };
  }

  const asksForMultiple = /\b(and|vs\.?|versus|compare|both|difference)\b/i.test(query);
  const useSecond =
    Boolean(second) &&
    (asksForMultiple ? second.score >= HIGH / 2 : second.score >= HIGH * 0.8 && second.score >= top.score * 0.85);
  const shown = useSecond ? [top, second] : [top];

  return {
    content: shown.map((r) => r.chunk.answer).join("\n\n"),
    sources: shown.map((r) => r.chunk.title),
    confidence: top.score >= HIGH ? "high" : "medium",
    topScore: top.score,
    followUps: (top.chunk.followUps ?? defaultFollowUps).slice(0, 3),
    passages: ranked.map((r) => r.chunk),
  };
}

export function answerFromChunks(query: string, chunks: KnowledgeChunk[], fallback: string): RagAnswer {
  return answerFromIndex(query, buildIndex(chunks), fallback);
}
