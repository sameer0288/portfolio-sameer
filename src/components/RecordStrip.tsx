import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { CountUp } from "./motion/CountUp";

export function RecordStrip() {
  return (
    <section id="record" aria-labelledby="record-title" className="border-t border-[var(--line-strong)] bg-[var(--ink)] text-[var(--paper)]">
      <div className="wrap py-14 sm:py-16">
        <h2 id="record-title" className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/60">
          The record, in numbers
        </h2>
        <dl className="mt-8 grid grid-cols-2 gap-px bg-white/15 md:grid-cols-3 lg:grid-cols-6">
          {PORTFOLIO_DATA.record.map((r, i) => (
            <div key={r.value} data-reveal="" style={{ ["--d" as string]: `${i * 80}ms` }} className="flex flex-col gap-3 bg-[var(--ink)] p-5">
              <dt className="order-2 text-[13px] leading-snug text-white/70">{r.label}</dt>
              <dd className="order-1 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                <CountUp value={r.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
