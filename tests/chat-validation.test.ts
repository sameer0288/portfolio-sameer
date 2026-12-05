import test from "node:test";
import assert from "node:assert/strict";
import { checkRateLimit } from "@/lib/rate-limiter";
import { answerQuestion, getDeterministicFallback } from "@/data/knowledge-base";
import { OpenRouterProvider } from "@/lib/chat-provider";

test("Rate limiter enforces request limits within sliding time window", () => {
  const testId = `test-client-${Date.now()}`;
  const opts = { intervalMs: 2000, maxRequests: 3 };
  assert.equal(checkRateLimit(testId, opts).success, true);
  assert.equal(checkRateLimit(testId, opts).success, true);
  assert.equal(checkRateLimit(testId, opts).success, true);
  const blocked = checkRateLimit(testId, opts);
  assert.equal(blocked.success, false);
  assert.equal(blocked.remaining, 0);
  assert.ok(blocked.resetSeconds > 0);
});

test("Experience answer lists every employer and the years", () => {
  const reply = getDeterministicFallback("Tell me about Sameer's experience and companies");
  for (const s of ["Techdome", "Kuanta", "TCS", "Markoknow", "3.5+ years"]) assert.ok(reply.includes(s), s);
});

test("Kuanta answer covers Milvus, 10M+ records, FastAPI and pitch decks", () => {
  const reply = getDeterministicFallback("What was Sameer's contribution to Kuanta AI?");
  for (const s of ["Milvus", "10M+", "FastAPI", "https://kuanta.ai/", "pitch deck"]) assert.ok(reply.includes(s), s);
});

test("Deal-scouting vocabulary retrieves the Kuanta passage", () => {
  const answer = answerQuestion("Has he built competitor search or similarity search?");
  assert.equal(answer.sources[0], "Kuanta deal scouting");
});

test("MPRAR answer has the modules and the live link", () => {
  const reply = getDeterministicFallback("What about MPRAR workforce management?");
  assert.ok(reply.includes("Clock-in/out"));
  assert.ok(reply.includes("https://mprar.com/"));
  assert.ok(reply.includes("28 companies"));
});

test("GrowZa answer has QR ordering and the live link", () => {
  const reply = getDeterministicFallback("What is Growza?");
  assert.ok(reply.includes("QR table"));
  assert.ok(reply.includes("https://www.growza.me/"));
});

test("Résumé answer links the PDF and the email", () => {
  const reply = getDeterministicFallback("Download Sameer's resume");
  assert.ok(reply.includes("1Bj-riZSYqMKnxaRKNktDy7L4Fc8shkgX"), "links the Google Drive résumé");
  assert.ok(reply.includes("sameersheikh0288@gmail.com"));
});

test("Markoknow answer has certificate ID and Drive link", () => {
  const reply = getDeterministicFallback("Show me the Markoknow certificate");
  assert.ok(reply.includes("110080"));
  assert.ok(reply.includes("Silver Belt"));
  assert.ok(reply.includes("https://drive.google.com/file/d/1XbJS6dSRiW62hg5Lz29BGc-0ojNn38PR/view?usp=sharing"));
});

test("Techdome question gets the EMR and RFP work", () => {
  const reply = getDeterministicFallback("What does Sameer do at Techdome on the EMR platform?");
  for (const s of ["Techdome", "PostgreSQL", "EMR", "RFP"]) assert.ok(reply.includes(s), s);
});

test("Comparison questions return both topics", () => {
  const reply = getDeterministicFallback("Compare Kuanta and TCS");
  assert.ok(reply.includes("Milvus"));
  assert.ok(reply.includes("YONO"));
});

test("C# / .NET question points to SlotSync", () => {
  const reply = getDeterministicFallback("Does he know C# and .NET?");
  assert.ok(reply.includes("SlotSync"));
  assert.ok(reply.includes("ASP.NET Core"));
});

test("Routing: intro, single skills and named projects reach the right passage", () => {
  assert.equal(answerQuestion("Tell me about Sameer").sources[0], "Profile");
  assert.equal(answerQuestion("Is he good at React?").sources[0], "Skills");
  assert.ok(answerQuestion("Tell me about MPRAR").sources[0].startsWith("MPRAR"));
  assert.equal(answerQuestion("Agentic AI experience?").sources[0], "GenAI work");
});

test("Availability answer says open to relocate", () => {
  assert.ok(getDeterministicFallback("Is he open to relocate?").includes("open to relocate"));
});

test("Unknown questions stay inside the portfolio and get starter follow-ups", () => {
  const answer = answerQuestion("What is the weather in Paris tomorrow?");
  assert.equal(answer.confidence, "low");
  assert.ok(answer.content.toLowerCase().includes("portfolio"));
  assert.ok(answer.followUps.length > 0);
});

test("Provider falls back to retrieval when no key is configured", async () => {
  const provider = new OpenRouterProvider();
  const res = await provider.sendMessage([{ role: "user", content: "Tell me about Sameer" }]);
  assert.ok(res.content.length > 20);
  assert.ok((res.followUps ?? []).length > 0);
  if (!provider.isConfigured()) {
    assert.equal(res.isFallback, true);
    assert.equal(res.provider, "deterministic-kb");
  }
});

test("Freelance questions say MPRAR since Feb 2026 and offer a way to start a project", () => {
  for (const q of ["Is he available for freelance work?", "What is he working on currently?", "Can I hire him for a contract project?"]) {
    const a = answerQuestion(q);
    assert.equal(a.sources[0], "Freelance work", q);
    assert.ok(a.content.includes("Feb 2026") && a.content.includes("MPRAR"), q);
  }
});
