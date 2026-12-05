"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { SocialLinks } from "./SocialLinks";

const { email, phone } = PORTFOLIO_DATA.personal;
type Status = { kind: "idle" | "sending" | "ok" | "error"; text?: string };

export function ContactSection() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget; // React clears currentTarget after the await below
    const form = new FormData(formEl);
    const payload = Object.fromEntries(form.entries());
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) return setStatus({ kind: "error", text: data.error || "Could not send. Email me directly instead." });
      if (data.mailtoFallback) {
        window.location.href = data.mailtoFallback;
        return setStatus({ kind: "ok", text: "Opening your email app with the message filled in." });
      }
      formEl.reset();
      setStatus({ kind: "ok", text: data.message || "Sent. I'll reply soon." });
    } catch {
      setStatus({ kind: "error", text: "Network error. Email me directly instead." });
    }
  }

  const field = "w-full border border-[var(--line-strong)] bg-transparent px-4 py-3 text-base outline-none focus:border-[var(--red)]";

  return (
    <section id="contact" aria-labelledby="contact-title" className="section bg-[var(--ink)] text-[var(--paper)]">
      <div className="wrap grid gap-14 lg:grid-cols-2">
        <div data-reveal="">
          <p className="kicker text-white/70">Contact</p>
          <h2 id="contact-title" className="display mt-5 text-6xl text-white sm:text-8xl">
            Let&apos;s build <span className="text-[var(--red)]">something.</span>
          </h2>
          <a href={`mailto:${email}`} className="mt-10 block break-all font-display text-2xl font-bold text-white underline decoration-[var(--red)] decoration-2 underline-offset-8 sm:text-3xl">
            {email}
          </a>
          <p className="mt-4 font-mono text-sm text-white/70">{phone} · India · open to relocate</p>
          <SocialLinks className="mt-8 [&_.icon-btn]:border-white/30 [&_.icon-btn]:text-white [&_.icon-btn:hover]:bg-white [&_.icon-btn:hover]:text-[var(--ink)]" />
        </div>

        <form onSubmit={onSubmit} className="grid gap-4 text-white [&_input]:border-white/40 [&_textarea]:border-white/40" noValidate>
          <label className="grid gap-2">
            <span className="label text-white/60">Name</span>
            <input name="name" required minLength={2} maxLength={100} autoComplete="name" className={field} />
          </label>
          <label className="grid gap-2">
            <span className="label text-white/60">Email</span>
            <input name="email" type="email" required autoComplete="email" className={field} />
          </label>
          <label className="grid gap-2">
            <span className="label text-white/60">Message</span>
            <textarea name="message" required rows={5} maxLength={2000} className={field} />
          </label>
          {/* Honeypot: hidden from people, filled by bots */}
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <button type="submit" disabled={status.kind === "sending"} className="btn-red justify-self-start disabled:opacity-60">
            {status.kind === "sending" ? "Sending…" : "Send message"}
          </button>
          <p role="status" aria-live="polite" className={`min-h-[1.5em] text-sm ${status.kind === "error" ? "text-[#ff8a7a]" : "text-white/80"}`}>
            {status.text}
          </p>
        </form>
      </div>
    </section>
  );
}
