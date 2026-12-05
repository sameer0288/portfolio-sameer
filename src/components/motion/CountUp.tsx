"use client";

import { useEffect, useRef, useState } from "react";

/** Splits "10M+", "~30%", "1,000+" into prefix / number / suffix. */
export function parseMetric(value: string) {
  const m = value.match(/^([^\d]*)([\d,.]+)(.*)$/);
  if (!m) return null;
  const n = Number(m[2].replace(/,/g, ""));
  return Number.isFinite(n) ? { prefix: m[1], n, suffix: m[3], commas: m[2].includes(",") } : null;
}

/** Counts a metric up from zero the first time it scrolls into view. Server HTML shows the final value. */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const parsed = parseMetric(value);
    const el = ref.current;
    if (!parsed || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const format = (x: number) => `${parsed.prefix}${parsed.commas ? Math.round(x).toLocaleString("en-US") : Math.round(x)}${parsed.suffix}`;
    setShown(format(0));
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1400;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / dur);
          setShown(format(parsed.n * (1 - Math.pow(1 - t, 3))));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <span ref={ref} className={className} aria-label={value}>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
