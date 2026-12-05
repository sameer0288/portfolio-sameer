import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { ArrowUpRight } from "./BrandIcons";

const { email, freelance } = PORTFOLIO_DATA.personal;
const SERVICES = ["SaaS products & MVPs", "Admin portals & dashboards", "REST APIs & backends", "RAG & AI automation", "Performance tuning"];
const FACTS = [
  { value: "28", label: "companies on the platform" },
  { value: "1,000+", label: "users across them" },
  { value: freelance.since, label: "started, still building" },
];

export function FreelanceBand() {
  return (
    <section id="freelance" aria-labelledby="freelance-title" className="border-b border-[var(--line-strong)] bg-[var(--red)] text-white">
      <div className="wrap grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div data-reveal="">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white/85">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping bg-white opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 bg-white" />
            </span>
            Currently freelancing
          </p>
          <h2 id="freelance-title" className="mt-6 font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-7xl">
            Building {freelance.client} for a UK client since {freelance.since}.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
            {freelance.what}. Alongside my full-time role, I take on freelance and contract work and build it end to end, from
            database to deploy.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${email}?subject=Freelance%20project`} className="btn bg-white text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white">
              Start a project
            </a>
            <a href={freelance.clientUrl} target="_blank" rel="noopener noreferrer" className="btn border border-white text-white hover:bg-white hover:text-[var(--red)]">
              See {freelance.client} <ArrowUpRight />
            </a>
          </div>
        </div>

        <div data-reveal="" style={{ ["--d" as string]: "150ms" }}>
          <dl className="grid grid-cols-3 border-y border-white/40">
            {FACTS.map((f) => (
              <div key={f.label} className="border-r border-white/40 py-4 pr-3 last:border-r-0 [&:not(:first-child)]:pl-3">
                <dd className="font-display text-2xl font-extrabold sm:text-3xl">{f.value}</dd>
                <dt className="mt-1 text-[12px] leading-snug text-white/85">{f.label}</dt>
              </div>
            ))}
          </dl>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Freelance services">
            {SERVICES.map((s) => (
              <li key={s} className="border border-white/60 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider">{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
