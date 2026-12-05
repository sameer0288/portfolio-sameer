"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { SocialLinks } from "./SocialLinks";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#chapters", label: "Chapters" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#resume", label: "Résumé" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line-strong)] bg-[var(--paper)]/95 backdrop-blur">
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <a href="#top" className="font-display text-lg font-extrabold uppercase tracking-tight sm:text-xl">
          Sameer Ali
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-[13px] font-medium uppercase tracking-[0.14em] hover:text-[var(--red)]">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SocialLinks className="hidden sm:flex" />
          <a href={`mailto:${PORTFOLIO_DATA.personal.email}?subject=Let's%20talk`} className="btn-red hidden px-4 py-2.5 md:inline-flex">
            Hire me
          </a>
          <button
            type="button"
            className="icon-btn lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="font-mono text-xs">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {/* Icons stay one tap away on phones too */}
      <div className="wrap flex justify-end pb-3 sm:hidden">
        <SocialLinks />
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Sections" className="border-t border-[var(--line)] lg:hidden">
          <div className="wrap flex flex-col py-2">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b border-[var(--line)] py-3 font-display text-lg font-bold uppercase last:border-0">
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
