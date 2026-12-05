"use client";

import type { Visual } from "@/data/knowledge-base";

/** Only http(s), mailto and same-site links are ever rendered. */
const safeHref = (href: string) => (/^(https?:|mailto:|\/)/.test(href) ? href : undefined);

function ExternalLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const safe = safeHref(href);
  if (!safe) return <span className={className}>{children}</span>;
  const external = safe.startsWith("http");
  return (
    <a href={safe} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

/** Structured cards under an answer: numbers, timeline, projects, skills or contact actions. */
export function ChatVisual({ visual }: { visual: Visual }) {
  switch (visual.type) {
    case "metrics":
      return (
        <dl className="mt-3 grid grid-cols-2 gap-px border border-[var(--line)] bg-[var(--line)]">
          {visual.items.map((m) => (
            <div key={m.value} className="flex flex-col bg-[var(--paper)] p-2.5">
              <dd className="order-1 font-display text-xl font-extrabold leading-none text-[var(--red)]">{m.value}</dd>
              <dt className="order-2 mt-1 text-[11px] leading-snug text-[var(--ink-2)]">{m.label}</dt>
            </div>
          ))}
        </dl>
      );
    case "timeline":
      return (
        <ol className="mt-3 border-l-2 border-[var(--ink)] pl-4">
          {visual.items.map((t) => (
            <li key={t.company} className="relative pb-3 last:pb-0">
              <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 bg-[var(--red)]" aria-hidden="true" />
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">{t.period}</p>
              <p className="font-display text-sm font-extrabold">{t.company}</p>
              <p className="text-[12px] leading-snug text-[var(--ink-2)]">{t.headline}</p>
            </li>
          ))}
        </ol>
      );
    case "projects":
      return (
        <ul className="mt-3 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {visual.items.map((p) => (
            <li key={p.title} className="py-2">
              {p.url ? (
                <ExternalLink href={p.url} className="font-display text-sm font-extrabold underline decoration-[var(--red)] underline-offset-2">
                  {p.title} ↗
                </ExternalLink>
              ) : (
                <span className="font-display text-sm font-extrabold">{p.title}</span>
              )}
              <p className="text-[12px] leading-snug text-[var(--ink-2)]">{p.impact}</p>
            </li>
          ))}
        </ul>
      );
    case "skills":
      return (
        <div className="mt-3 space-y-2">
          {visual.groups.map((g) => (
            <div key={g.title}>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">{g.title}</p>
              <p className="mt-1 flex flex-wrap gap-1">
                {g.skills.map((s) => (
                  <span key={s} className="border border-[var(--line)] px-1.5 py-0.5 text-[11px]">{s}</span>
                ))}
              </p>
            </div>
          ))}
        </div>
      );
    case "actions":
      return (
        <div className="mt-3 grid grid-cols-2 gap-2">
          {visual.items.map((a, i) => (
            <ExternalLink
              key={a.label}
              href={a.href}
              className={`px-2 py-2 text-center font-display text-[11px] font-extrabold uppercase tracking-wider ${
                i === 0 ? "bg-[var(--red)] text-white" : "border border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white"
              }`}
            >
              {a.label}
            </ExternalLink>
          ))}
        </div>
      );
  }
}
