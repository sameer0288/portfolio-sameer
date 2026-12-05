"use client";

import Image from "next/image";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { openChat } from "./ChatAssistant";

const { personal } = PORTFOLIO_DATA;
const PATH = ["Markoknow", "TCS", "Kuanta", "Techdome"];

export function Hero() {
  const rows: [string, string][] = [
    ["Now", personal.status.now],
    ["Last", personal.status.last],
    ["Base", personal.status.base],
    ["Looking", personal.status.looking],
  ];

  return (
    <section id="top" className="wrap grid gap-12 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1fr_360px] lg:gap-16 lg:pb-28">
      <div>
        <p className="kicker">Full stack developer · AI developer · SDE · {personal.years} years</p>

        <h1 className="display mt-8 text-[13vw] sm:text-7xl lg:text-[88px]">
          I build <span className="whitespace-nowrap">full-stack</span> products and <span className="text-[var(--red)]">GenAI systems</span> that ship.
        </h1>

        <p className="mt-10 max-w-2xl text-lg leading-relaxed text-[var(--ink-2)] sm:text-xl">
          In 2023 I was writing Node.js APIs as an intern. Since then I&apos;ve tuned PostgreSQL for{" "}
          <strong className="text-[var(--ink)]">SBI YONO 2.0</strong> at TCS, made{" "}
          <strong className="text-[var(--ink)]">10M+ startup records</strong> searchable with RAG at Kuanta, and today I build a
          healthcare EMR and AI automation at <strong className="text-[var(--ink)]">Techdome</strong>. On the side I shipped GrowZa,
          a CRM with 1,000+ users. This page is the record.
        </p>

        <ol className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2" aria-label="Career path">
          {PATH.map((step, i) => (
            <li key={step} className="flex items-center gap-3">
              <a
                href="#chapters"
                className={`border-b-2 pb-0.5 font-display text-sm font-extrabold uppercase tracking-[0.14em] ${
                  i === PATH.length - 1 ? "border-[var(--red)] text-[var(--red)]" : "border-[var(--ink)]"
                }`}
              >
                {step}
              </a>
              {i < PATH.length - 1 && <span className="text-[var(--red)]" aria-hidden="true">→</span>}
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-wrap gap-3">
          <a href="#work" className="btn-red">See the work</a>
          <button type="button" onClick={() => openChat()} className="btn-ghost">
            <span className="h-2 w-2 animate-blink bg-[var(--red)]" aria-hidden="true" /> Ask my AI about me
          </button>
        </div>
      </div>

      <aside className="lg:border-l lg:border-[var(--line-strong)] lg:pl-10">
        {/* Square frame to match the square source photo, so nothing is cropped */}
        <div className="relative aspect-square w-full max-w-[360px] overflow-hidden bg-[var(--paper-2)]">
          <Image
            src={personal.avatarUrl}
            alt="Sameer Ali, full stack developer and AI developer"
            fill
            priority
            sizes="(min-width: 1024px) 360px, 90vw"
            className="object-cover grayscale contrast-[1.05]"
          />
        </div>

        <p className="mt-6 inline-block bg-[var(--red)] px-3 py-1.5 font-display text-xs font-extrabold uppercase tracking-[0.16em] text-white">
          Open to work · relocate
        </p>

        <dl className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[84px_1fr] gap-3 py-3">
              <dt className="label pt-0.5">{k}</dt>
              <dd className="text-[15px] leading-snug">{v}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </section>
  );
}
