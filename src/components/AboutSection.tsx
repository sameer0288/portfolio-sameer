import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export function AboutSection() {
  const { education, certifications, achievements } = PORTFOLIO_DATA;
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-[var(--paper-2)]">
      <div className="wrap grid gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div data-reveal="">
          <p className="kicker">About</p>
          <h2 id="about-title" className="display mt-5 text-5xl sm:text-6xl">Fixing what slows teams down.</h2>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-[var(--ink-2)]">
            <p>
              I like the problems that sit between product and backend: a slow query, a flaky integration, a team writing the
              same document by hand every week.
            </p>
            <p>
              Most of my work is plain engineering: clean APIs, the right index, a cache in the right place. The GenAI part is
              making LLMs and RAG do something useful on real data, like finding a startup&apos;s competitors among 10M+ records or
              drafting a proposal from an RFP.
            </p>
            <p>I&apos;m based in India and open to relocate.</p>
          </div>

          <h3 className="label mt-12">Education</h3>
          <ul className="mt-4 border-t border-[var(--line-strong)]">
            {education.map((e) => (
              <li key={e.institution} className="grid gap-1 border-b border-[var(--line)] py-4 sm:grid-cols-[1fr_auto]">
                <div>
                  <p className="font-display text-lg font-extrabold">{e.degree}</p>
                  <p className="text-[var(--ink-2)]">{e.institution} · {e.grade}</p>
                </div>
                <p className="font-mono text-xs text-[var(--muted)]">{e.period}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="label">Achievements</h3>
          <ul className="mt-4 border-t border-[var(--line-strong)]">
            {achievements.map((a) => (
              <li key={a} className="border-b border-[var(--line)] py-4 font-display text-lg font-bold leading-snug">{a}</li>
            ))}
          </ul>

          <h3 className="label mt-12">Certifications</h3>
          <ul className="mt-4 border-t border-[var(--line-strong)]">
            {certifications.map((c) => (
              <li key={c.title} className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-3.5">
                <span>
                  <span className="font-semibold">{c.title}</span>
                  <span className="text-[var(--ink-2)]"> · {c.issuer}</span>
                </span>
                {c.url && (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="ulink shrink-0 font-mono text-xs uppercase">
                    Verify
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
