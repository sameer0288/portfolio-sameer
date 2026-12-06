"use client";

import { useEffect, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { SocialLinks } from "./SocialLinks";
import { pathFor, type SectionId } from "@/lib/sections";

const LINKS: { id: SectionId; label: string }[] = [
  { id: "top", label: "Home" },
  { id: "work", label: "Work" },
  { id: "chapters", label: "Chapters" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "resume", label: "Résumé" },
];

const pill = "rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,white_88%,transparent)] shadow-[0_10px_30px_-12px_rgba(0,0,0,0.25)] backdrop-blur";
const iconPill = `${pill} p-1 [&_.icon-btn]:h-9 [&_.icon-btn]:w-9 [&_.icon-btn]:rounded-full [&_.icon-btn]:border-0`;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");

  // Highlight the section currently in the middle of the screen.
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 pt-3">
      {/* Phones and tablets: one pill with name, profile icons and menu */}
      <div className="wrap lg:hidden">
        <div className={`${pill} flex items-center justify-between gap-2 py-1.5 pl-4 pr-1.5`}>
          <a href="/" className="whitespace-nowrap font-display text-sm font-extrabold uppercase tracking-tight sm:text-base">
            Sameer Ali
          </a>
          <div className="flex items-center gap-1">
            <SocialLinks className="gap-0.5 [&_.icon-btn]:h-8 [&_.icon-btn]:w-8 [&_.icon-btn]:rounded-full [&_.icon-btn]:border-0 sm:[&_.icon-btn]:h-9 sm:[&_.icon-btn]:w-9" />
            <button
              type="button"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ink)] text-white"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="font-mono text-xs">{open ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop: name, section links and profile icons as three floating pills */}
      <div className="wrap hidden items-center justify-between gap-3 lg:flex">
        <a href="/" className={`${pill} px-5 py-2.5 font-display text-lg font-extrabold uppercase tracking-tight`}>
          Sameer Ali
        </a>
        <nav aria-label="Sections" className={`${pill} flex items-center gap-1 p-1.5`}>
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={pathFor(l.id)}
              aria-current={active === l.id ? "true" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                active === l.id ? "bg-[var(--paper)] text-[var(--ink)] ring-2 ring-[var(--red)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <SocialLinks className={iconPill} />
          <a
            href={`mailto:${PORTFOLIO_DATA.personal.email}?subject=Let's%20talk`}
            className="hidden rounded-full bg-[var(--red)] px-5 py-3 font-display text-sm font-extrabold uppercase tracking-[0.1em] text-white shadow-[0_10px_30px_-12px_rgba(229,52,29,0.7)] transition hover:bg-[var(--ink)] xl:inline-flex"
          >
            Hire me
          </a>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Sections" className="wrap mt-2 lg:hidden">
          <div className="flex flex-col rounded-3xl border border-[var(--line)] bg-white p-2 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.25)]">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={pathFor(l.id)}
                onClick={() => setOpen(false)}
                className={`rounded-2xl px-4 py-3 font-display text-lg font-bold ${active === l.id ? "bg-[var(--paper)] ring-2 ring-[var(--red)]" : ""}`}
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
