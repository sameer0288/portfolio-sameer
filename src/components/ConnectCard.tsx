"use client";

import { useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { useResumeModal } from "@/context/ResumeModalContext";
import { GithubIcon, LinkedinIcon, MailIcon, ResumeIcon, XIcon } from "./BrandIcons";

const { linkedin, x, github, email } = PORTFOLIO_DATA.personal;
const CYCLE_MS = 1800;

type Item = { label: string; icon: React.ReactNode; href?: string; onClick?: () => void };

/**
 * "Let's connect" card with a dock of profile links. While the card is on screen the dock
 * lifts each icon in turn and shows its label (no hover needed); hovering takes over and the
 * cycle pauses. Reduced-motion visitors get a still dock.
 */
export function ConnectCard() {
  const { openResume } = useResumeModal();
  const items: Item[] = [
    { label: "LinkedIn", icon: <LinkedinIcon className="h-5 w-5" />, href: linkedin },
    { label: "X / Twitter", icon: <XIcon className="h-5 w-5" />, href: x },
    { label: "GitHub", icon: <GithubIcon className="h-5 w-5" />, href: github },
    { label: "Email", icon: <MailIcon className="h-5 w-5" />, href: `mailto:${email}` },
    { label: "Résumé", icon: <ResumeIcon className="h-5 w-5" />, onClick: () => openResume() },
  ];

  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    const t = window.setInterval(() => {
      if (visible && !document.hidden) setActive((a) => (a + 1) % items.length);
    }, CYCLE_MS);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, [items.length]);

  const on = hovered ?? active;

  return (
    <section id="connect" aria-labelledby="connect-title" className="wrap py-20 sm:py-24">
      <div data-reveal="" className="grid gap-10 rounded-[2rem] border border-[var(--line)] bg-white/60 p-8 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.25)] sm:p-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 id="connect-title" className="font-display text-5xl font-bold tracking-[-0.03em] sm:text-6xl">Let&apos;s connect</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-[var(--ink-2)]">
            I build products, solve real problems and take ownership from idea to launch. Have something worth building?
            Let&apos;s talk.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${email}`} className="inline-flex items-center gap-2 rounded-2xl bg-[var(--ink)] px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5">
              <MailIcon /> Contact
            </a>
            <a href="#work" className="inline-flex items-center gap-2 rounded-2xl border border-[var(--line)] bg-white px-5 py-3 font-semibold transition hover:-translate-y-0.5">
              See projects <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div ref={ref} className="flex min-h-[260px] items-center justify-center rounded-3xl border border-[var(--line)] bg-white">
          <ul
            className="flex items-end gap-2 rounded-2xl border border-[var(--line)] bg-white px-3 py-3 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)] sm:gap-3"
            onMouseLeave={() => setHovered(null)}
            aria-label="Profiles"
          >
            {items.map((it, i) => {
              const dist = Math.abs(i - on);
              const lift = dist === 0 ? "-translate-y-2.5 scale-[1.18]" : dist === 1 ? "-translate-y-0.5 scale-[1.06]" : "";
              const cls = `flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--line)] bg-white text-[var(--ink)] shadow-sm transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] sm:h-14 sm:w-14 ${lift}`;
              return (
                <li key={it.label} className="relative" onMouseEnter={() => setHovered(i)}>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[var(--line)] bg-white px-2 py-0.5 text-xs shadow-sm transition-all duration-300 ${
                      dist === 0 ? "opacity-100" : "translate-y-1 opacity-0"
                    }`}
                  >
                    {it.label}
                  </span>
                  {it.href ? (
                    <a
                      href={it.href}
                      aria-label={it.label}
                      className={cls}
                      onFocus={() => setHovered(i)}
                      onBlur={() => setHovered(null)}
                      {...(it.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {it.icon}
                    </a>
                  ) : (
                    <button type="button" aria-label={it.label} className={cls} onClick={it.onClick} onFocus={() => setHovered(i)} onBlur={() => setHovered(null)}>
                      {it.icon}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
