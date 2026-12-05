import { NextRequest, NextResponse } from "next/server";
import { getActiveChatProvider, ChatMessage } from "@/lib/chat-provider";
import { checkRateLimit, getClientIp } from "@/lib/rate-limiter";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16_000;
const MAX_MESSAGES = 12;

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    // Rate limit: 10 requests per 60 seconds per IP
    const rateCheck = checkRateLimit(`chat:${ip}`, { intervalMs: 60_000, maxRequests: 10 });

    if (!rateCheck.success) {
      return NextResponse.json(
        {
          error: "Rate limit exceeded. Please wait before asking another question.",
          resetSeconds: rateCheck.resetSeconds,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateCheck.resetSeconds),
            "X-RateLimit-Limit": String(rateCheck.limit),
            "X-RateLimit-Remaining": "0",
          },
        }
      );
    }

    // Read at most MAX_BODY_BYTES; reject anything bigger before parsing.
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Request too large." }, { status: 413 });
    }
    let body: { messages?: unknown } | null = null;
    try {
      body = JSON.parse(raw);
    } catch {
      body = null;
    }
    if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json(
        { error: "Invalid request payload. Expected { messages: Array<{role, content}> }" },
        { status: 400 }
      );
    }

    // Keep the last MAX_MESSAGES turns; only "user"/"assistant" roles, plain text, 600 chars each.
    const sanitizedMessages: ChatMessage[] = [];
    for (const msg of body.messages.slice(-MAX_MESSAGES)) {
      if (typeof msg !== "object" || msg === null) continue;
      const m = msg as { role?: unknown; content?: unknown };
      const role = m.role === "assistant" ? "assistant" : "user";
      const rawContent = typeof m.content === "string" ? m.content.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").trim() : "";
      if (!rawContent) continue;
      sanitizedMessages.push({ role, content: rawContent.slice(0, 600) });
    }

    if (sanitizedMessages.length === 0) {
      return NextResponse.json({ error: "No valid message content provided." }, { status: 400 });
    }

    const provider = getActiveChatProvider();
    const result = await provider.sendMessage(sanitizedMessages);

    return NextResponse.json(
      {
        content: result.content,
        isFallback: result.isFallback,
        provider: result.provider,
        model: result.model,
        note: result.note,
        sources: result.sources ?? [],
        followUps: result.followUps ?? [],
        visual: result.visual ?? null,
        blocked: result.blocked ?? null,
      },
      {
        status: 200,
        headers: {
          "X-RateLimit-Limit": String(rateCheck.limit),
          "X-RateLimit-Remaining": String(rateCheck.remaining),
        },
      }
    );
  } catch (err: unknown) {
    console.error("[API/chat] Internal server error:", err);
    return NextResponse.json(
      {
        error: "An unexpected error occurred while processing your query.",
      },
      { status: 500 }
    );
  }
}
