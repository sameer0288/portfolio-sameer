import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { ArrowUpRight } from "./BrandIcons";

export function Chapters() {
  return (
    <section id="chapters" aria-labelledby="chapters-title" className="section bg-[var(--paper-2)]">
      <div className="wrap">
        <div className="section-head" data-reveal="">
          <div>
            <p className="kicker">Experience</p>
            <h2 id="chapters-title" className="display mt-5 text-5xl sm:text-7xl">Chapters.</h2>
          </div>
          <p className="max-w-sm text-[var(--ink-2)]">From a SaaS internship to banking, AI search, healthcare and freelance work for a UK client. Latest first.</p>
        </div>

        <ol className="border-t border-[var(--line-strong)]">
          {PORTFOLIO_DATA.experience.map((e) => (
            <li key={e.id} data-reveal="" className="grid gap-6 border-b border-[var(--line-strong)] py-10 md:grid-cols-[220px_1fr] md:gap-10">
              <div>
                <p className="font-mono text-sm text-[var(--red)]">Ch. {e.chapter}</p>
                <p className="mt-3 font-display text-sm font-extrabold uppercase tracking-[0.12em]">{e.period}</p>
                <p className="label mt-1">{e.location}</p>
                {(e.current || e.freelance) && (
                  <p className="mt-3 flex flex-wrap gap-1.5">
                    {e.current && (
                      <span className="inline-flex items-center gap-1.5 bg-[var(--red)] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white">
                        <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                          <span className="absolute inline-flex h-full w-full animate-ping bg-white opacity-75" />
                          <span className="relative inline-flex h-1.5 w-1.5 bg-white" />
                        </span>
                        Now
                      </span>
                    )}
                    {e.freelance && (
                      <span className="border border-[var(--ink)] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em]">Freelance</span>
                    )}
                  </p>
                )}
              </div>
              <div>
                <h3 className="display text-3xl sm:text-4xl">
                  {e.companyUrl ? (
                    <a href={e.companyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--red)]">
                      {e.company} <ArrowUpRight className="h-5 w-5" />
                    </a>
                  ) : (
                    e.company
                  )}
                </h3>
                <p className="mt-2 font-medium text-[var(--ink-2)]">{e.role}</p>
                <p className="mt-5 font-display text-xl font-bold leading-snug">{e.headline}</p>
                <ul className="mt-5 space-y-2.5">
                  {e.bullets.map((b) => (
                    <li key={b} className="relative max-w-3xl pl-5 text-[15px] leading-relaxed text-[var(--ink-2)]">
                      <span className="absolute left-0 top-[0.6em] h-1.5 w-1.5 bg-[var(--red)]" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {e.stack.map((s) => <span key={s} className="chip bg-[var(--paper)]">{s}</span>)}
                  {e.certificateUrl && (
                    <a href={e.certificateUrl} target="_blank" rel="noopener noreferrer" className="ulink ml-2 font-mono text-xs uppercase">
                      {e.certificateBadge} · certificate #{e.certificateId}
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
