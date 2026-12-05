import { SYSTEM_PROMPT, answerQuestion, buildGroundingContext } from "@/data/knowledge-base";

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface ChatProviderResult {
  content: string;
  isFallback: boolean;
  provider: string;
  model: string;
  note?: string;
  sources?: string[];
  followUps?: string[];
}

export interface ChatProvider {
  name: string;
  sendMessage(messages: ChatMessage[]): Promise<ChatProviderResult>;
}

const LLM_TIMEOUT_MS = 8000;

/**
 * Retrieve, then generate.
 *
 * Every question first goes through local BM25 retrieval. With an OpenRouter key,
 * the top passages are handed to the model as the only allowed context; if the
 * model is slow, fails, or there is no key, the retrieved passages are returned
 * directly. Off-topic questions never reach the model.
 */
export class OpenRouterProvider implements ChatProvider {
  name = "openrouter";
  private apiKey = process.env.OPENROUTER_API_KEY?.trim() || "";
  private model = process.env.OPENROUTER_MODEL || "meta-llama/llama-3.3-70b-instruct:free";

  isConfigured(): boolean {
    return this.apiKey.length > 0 && !this.apiKey.startsWith("your_");
  }

  async sendMessage(messages: ChatMessage[]): Promise<ChatProviderResult> {
    const lastUserMessage = messages.filter((m) => m.role === "user").pop()?.content || "";
    const retrieved = answerQuestion(lastUserMessage);
    const sourceNote = retrieved.sources.length ? `Sources: ${retrieved.sources.join(" · ")}` : undefined;

    const local: ChatProviderResult = {
      content: retrieved.content,
      isFallback: !this.isConfigured(),
      provider: this.isConfigured() ? "portfolio-rag" : "deterministic-kb",
      model: "bm25-rag-v2",
      sources: retrieved.sources,
      followUps: retrieved.followUps,
      note: sourceNote,
    };

    if (!this.isConfigured() || retrieved.confidence === "low") return local;

    try {
      const reply = await this.generate(messages, buildGroundingContext(retrieved));
      if (!reply) return local;
      return { ...local, content: reply, isFallback: false, provider: "openrouter", model: this.model };
    } catch {
      return local;
    }
  }

  private async generate(messages: ChatMessage[], context: string): Promise<string | null> {
    const history = messages.slice(-6).map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), LLM_TIMEOUT_MS);
    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
          "X-Title": "Sameer Ali Portfolio",
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "system", content: `Retrieved passages:\n\n${context}` },
            ...history,
          ],
          max_tokens: 450,
          temperature: 0.2,
        }),
        signal: controller.signal,
      });
      if (!response.ok) return null;
      const data = await response.json();
      return data?.choices?.[0]?.message?.content?.trim() || null;
    } finally {
      clearTimeout(timeoutId);
    }
  }
}

export function getActiveChatProvider(): ChatProvider {
  return new OpenRouterProvider();
}
