"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import type { Visual } from "@/data/knowledge-base";
import { useResumeModal } from "@/context/ResumeModalContext";
import { ChatVisual } from "./ChatVisual";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
  visual?: Visual | null;
}

const OPEN_EVENT = "open-portfolio-chat";
const STARTERS = [
  "Why should we hire Sameer?",
  "What did he build at Kuanta?",
  "Walk me through his experience",
  "Does he know C# and .NET?",
  "Is he open to relocate?",
];
const WELCOME =
  "Hi, I'm Sameer's AI assistant. I search his verified profile (RAG) and answer from it, with sources. Ask about his work, projects, stack or availability.";

/** Open the chat from anywhere, optionally asking a question straight away. */
export function openChat(question?: string) {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: question }));
}

/* ---------- tiny, safe markdown: **bold**, [links](url), "- " and "1. " lists ---------- */
function inline(text: string, key: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={`${key}-${i}`}>{bold[1]}</strong>;
    const a = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (a) {
      const href = a[2];
      const safe = /^(https?:|mailto:|\/)/.test(href) ? href : "#";
      const external = safe.startsWith("http");
      return (
        <a key={`${key}-${i}`} href={safe} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {a[1]}
        </a>
      );
    }
    return <Fragment key={`${key}-${i}`}>{part}</Fragment>;
  });
}

function Markdown({ text }: { text: string }) {
  const blocks: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (k: number) => {
    if (!list.length) return;
    blocks.push(<ul key={`ul-${k}`}>{list.map((li, i) => <li key={i}>{inline(li, `li-${k}-${i}`)}</li>)}</ul>);
    list = [];
  };
  text.split("\n").forEach((raw, i) => {
    const line = raw.trim();
    const item = line.match(/^(?:[-*]|\d+\.)\s+(.*)$/);
    if (item) return void list.push(item[1]);
    flush(i);
    if (line) blocks.push(<p key={`p-${i}`}>{inline(line, `p-${i}`)}</p>);
  });
  flush(-1);
  return <div className="chat-md">{blocks}</div>;
}

export function ChatAssistant() {
  const { openResume } = useResumeModal();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([{ id: "welcome", role: "assistant", content: WELCOME }]);
  const [suggestions, setSuggestions] = useState<string[]>(STARTERS);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  const send = useCallback(async (raw: string) => {
    const text = raw.trim().slice(0, 600);
    if (!text) return;
    setError(null);
    const userMsg: Message = { id: `u-${Date.now()}`, role: "user", content: text };
    const history = [...messagesRef.current, userMsg];
    setMessages(history);
    setInput("");
    setSuggestions([]);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.filter((m) => m.id !== "welcome").map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(res.status === 429 ? "Too many questions at once. Give it a minute." : data.error || "The assistant couldn't answer just now.");
        return;
      }
      setMessages((prev) => [...prev, { id: `a-${Date.now()}`, role: "assistant", content: data.content, sources: data.sources, visual: data.visual }]);
      const asked = new Set(history.filter((m) => m.role === "user").map((m) => m.content.toLowerCase()));
      setSuggestions(Array.isArray(data.followUps) ? data.followUps.filter((s: string) => !asked.has(s.toLowerCase())) : []);
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      const q = (e as CustomEvent<string | undefined>).detail;
      if (q) void send(q);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, [send]);

  useEffect(() => {
    if (!open) return;
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const isPhone = window.matchMedia("(max-width: 639px)").matches;
    if (isPhone) document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      if (isPhone) document.body.style.overflow = "";
    };
  }, [open, messages, loading]);

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="chat-launcher fixed bottom-4 right-4 z-50 flex items-center gap-2.5 border border-[var(--ink)] bg-[var(--ink)] px-4 py-3 font-display text-xs sm:bottom-5 sm:right-5 sm:gap-3 sm:px-5 sm:py-3.5 sm:text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[6px_6px_0_var(--red)] transition hover:-translate-y-0.5"
        >
          <span className="h-2.5 w-2.5 animate-blink bg-[var(--red)]" aria-hidden="true" />
          Ask my AI
        </button>
      )}

      {open && (
        <section
          role="dialog"
          aria-label="Ask Sameer's AI assistant"
          className="chat-panel fixed inset-x-0 top-0 z-50 flex h-[100dvh] flex-col border-[var(--ink)] bg-[var(--paper)] sm:inset-auto sm:bottom-5 sm:right-5 sm:h-[620px] sm:max-h-[calc(100vh-40px)] sm:w-[420px] sm:border sm:shadow-[8px_8px_0_var(--red)]"
        >
          <header className="flex items-center justify-between gap-3 bg-[var(--ink)] px-4 py-3 text-white">
            <div>
              <p className="font-display text-base font-extrabold uppercase tracking-tight">Ask about Sameer</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">RAG · verified profile</p>
            </div>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => openResume()}
                className="px-2 py-1 font-mono text-[11px] uppercase text-white/70 hover:text-white"
              >
                Résumé
              </button>
              <button
                type="button"
                onClick={() => {
                  setMessages([{ id: "welcome", role: "assistant", content: WELCOME }]);
                  setSuggestions(STARTERS);
                  setError(null);
                }}
                className="px-2 py-1 font-mono text-[11px] uppercase text-white/70 hover:text-white"
              >
                Reset
              </button>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="px-2 py-1 text-white/80 hover:text-white">
                ✕
              </button>
            </div>
          </header>

          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5" aria-live="polite">
            {messages.map((m) =>
              m.role === "user" ? (
                <div key={m.id} className="ml-10 bg-[var(--ink)] px-4 py-3 text-[15px] text-white">{m.content}</div>
              ) : (
                <div key={m.id} className="mr-6 border-l-4 border-[var(--red)] bg-white px-4 py-3 text-[15px] leading-relaxed">
                  <Markdown text={m.content} />
                  {m.visual && <ChatVisual visual={m.visual} />}
                  {m.sources && m.sources.length > 0 && (
                    <p className="mt-3 flex flex-wrap gap-1.5">
                      {m.sources.map((s) => (
                        <span key={s} className="border border-[var(--line)] px-1.5 py-0.5 font-mono text-[10px] uppercase text-[var(--muted)]">
                          {s}
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              )
            )}
            {loading && (
              <div className="mr-6 flex items-center gap-2 border-l-4 border-[var(--red)] bg-white px-4 py-3 font-mono text-xs uppercase text-[var(--muted)]">
                <span className="h-2 w-2 animate-blink bg-[var(--red)]" /> Searching his profile…
              </div>
            )}
            {error && <p className="border border-[var(--red)] px-3 py-2 text-sm text-[var(--red)]">{error}</p>}
            {!loading && suggestions.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button key={s} type="button" onClick={() => send(s)} className="border border-[var(--ink)] px-3 py-1.5 text-left text-[13px] hover:bg-[var(--ink)] hover:text-white">
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!loading) void send(input);
            }}
            className="flex border-t border-[var(--ink)] pb-[env(safe-area-inset-bottom)]"
          >
            <label htmlFor="chat-input" className="sr-only">Ask a question</label>
            <input
              id="chat-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={600}
              placeholder="Ask about projects, stack, availability…"
              className="min-w-0 flex-1 bg-transparent px-4 py-4 text-base outline-none"
            />
            <button type="submit" disabled={loading || !input.trim()} className="bg-[var(--red)] px-5 font-display text-sm font-extrabold uppercase text-white disabled:opacity-40">
              Ask
            </button>
          </form>
        </section>
      )}
    </>
  );
}
