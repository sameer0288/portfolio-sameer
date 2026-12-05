import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="wrap">
        <div className="section-head" data-reveal="">
          <div>
            <p className="kicker">Stack</p>
            <h2 id="skills-title" className="display mt-5 text-5xl sm:text-7xl">What I work with.</h2>
          </div>
          <p className="max-w-sm text-[var(--ink-2)]">Front end to database to model. Everything here has been used in production or a shipped project.</p>
        </div>
        <div className="grid gap-px border border-[var(--line-strong)] bg-[var(--line-strong)] sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_DATA.skills.map((g) => (
            <div key={g.title} className="bg-[var(--paper)] p-6">
              <h3 className="font-display text-xl font-extrabold uppercase tracking-tight">{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.skills.map((s) => <li key={s} className="chip">{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
