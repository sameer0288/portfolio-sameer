import Image from "next/image";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { ArrowUpRight } from "./BrandIcons";

function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 border-b-2 border-[var(--ink)] pb-0.5 font-display text-xs font-extrabold uppercase tracking-[0.14em] hover:border-[var(--red)] hover:text-[var(--red)]">
      {children} <ArrowUpRight />
    </a>
  );
}

export function WorkSection() {
  const { projects, moreProjects } = PORTFOLIO_DATA;
  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="wrap">
        <div className="section-head" data-reveal="">
          <div>
            <p className="kicker">Selected work</p>
            <h2 id="work-title" className="display mt-5 text-5xl sm:text-7xl">Proof of work.</h2>
          </div>
          <p className="max-w-sm text-[var(--ink-2)]">
            Shipped products, client work and the systems behind them. Each one has a link you can open.
          </p>
        </div>

        <ol className="border-t border-[var(--line-strong)]">
          {projects.map((p) => (
            <li key={p.id} data-reveal="" className="group grid gap-4 border-b border-[var(--line-strong)] py-12 lg:grid-cols-[80px_1fr] lg:gap-10">
              <span className="font-mono text-sm text-[var(--red)]">{p.index}</span>

              <div className="min-w-0">
                <p className="label">{p.kind}</p>
                <h3 className="display mt-3 text-4xl sm:text-5xl">
                  {p.title}
                  {p.current && (
                  <span className="ml-3 inline-flex translate-y-[-0.35em] items-center gap-1.5 bg-[var(--red)] px-2 py-1 align-middle font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white">
                    <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping bg-white opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 bg-white" />
                    </span>
                    Current
                  </span>
                  )}
                </h3>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--ink-2)]">{p.summary}</p>

                {p.imageUrl && (
                  // Natural aspect ratio (h-auto): the whole screenshot shows on every screen size, nothing cropped.
                  <div className="mt-8 max-w-3xl overflow-hidden border border-[var(--line-strong)] bg-white">
                    <Image
                      src={p.imageUrl}
                      alt={`${p.title} screenshot`}
                      width={1024}
                      height={500}
                      sizes="(min-width: 1024px) 768px, 100vw"
                      className="block h-auto w-full grayscale transition duration-700 group-hover:scale-[1.02] group-hover:grayscale-0"
                    />
                  </div>
                )}

                <ul className="mt-6 space-y-2">
                  {p.built.map((b) => (
                    <li key={b} className="relative pl-5 text-[15px] leading-relaxed">
                      <span className="absolute left-0 top-[0.6em] h-1.5 w-1.5 bg-[var(--red)]" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 border-l-4 border-[var(--red)] pl-4 font-display text-lg font-bold leading-snug">{p.impact}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((s) => <span key={s} className="chip">{s}</span>)}
                </div>

                <div className="mt-7 flex flex-wrap gap-6">
                  {p.liveUrl && <ExtLink href={p.liveUrl}>Visit {new URL(p.liveUrl).hostname.replace(/^www\./, "")}</ExtLink>}
                  {p.githubUrl && <ExtLink href={p.githubUrl}>View code</ExtLink>}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-20">
          <h3 className="kicker">More builds</h3>
          <ul className="mt-6 border-t border-[var(--line-strong)]">
            {moreProjects.map((m) => (
              <li key={m.title} className="grid gap-2 border-b border-[var(--line)] py-4 sm:grid-cols-[220px_1fr_160px_auto] sm:items-center sm:gap-6">
                <span className="font-display text-lg font-extrabold">{m.title}</span>
                <span className="text-[var(--ink-2)]">{m.what}</span>
                <span className="font-mono text-xs text-[var(--muted)]">{m.stack}</span>
                <span className="flex gap-4 font-mono text-xs uppercase">
                  {m.liveUrl && <a href={m.liveUrl} target="_blank" rel="noopener noreferrer" className="ulink">Live</a>}
                  {m.githubUrl && <a href={m.githubUrl} target="_blank" rel="noopener noreferrer" className="ulink">Code</a>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
