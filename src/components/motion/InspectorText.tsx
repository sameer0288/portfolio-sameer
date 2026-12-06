"use client";

import { Fragment, useEffect, useRef, useState } from "react";

const SLOT_EVERY_MS = 1500; // a selection box glides to a new letter every 1.5 s (two boxes, taking turns)
const SLOTS = 2;

export interface TextSegment {
  text: string;
  className?: string;
}

type Mark = { x: number; y: number; filled: boolean };
type Box = { x: number; y: number; w: number; h: number; ch: string; marks: Mark[] };

/** A few small handle squares scattered around the selection, different every time. */
const randomMarks = (): Mark[] =>
  Array.from({ length: 3 }, () => ({ x: Math.random() * 1.6 - 0.3, y: Math.random() * 1.6 - 0.3, filled: Math.random() > 0.5 }));

/** Size label that counts smoothly from the previous measurement to the new one. */
function Measure({ ch, w, h }: { ch: string; w: number; h: number }) {
  const [shown, setShown] = useState({ w, h });
  const prev = useRef({ w, h });
  useEffect(() => {
    const from = prev.current;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 700);
      const e = 1 - Math.pow(1 - t, 3);
      setShown({ w: from.w + (w - from.w) * e, h: from.h + (h - from.h) * e });
      if (t < 1) raf = requestAnimationFrame(tick);
      else prev.current = { w, h };
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [w, h]);
  // CSS content keeps the label out of the heading text (SEO, screen readers).
  return (
    <span className="absolute -top-5 left-0 flex items-center gap-1.5 whitespace-nowrap font-mono text-[10px] font-normal tracking-normal text-[var(--muted)]">
      <span data-label={ch} className="border border-[color-mix(in_srgb,var(--ink)_35%,transparent)] px-[3px] leading-none before:content-[attr(data-label)]" />
      <span data-label={`${Math.round(shown.w)} × ${Math.round(shown.h)}`} className="before:content-[attr(data-label)]" />
    </span>
  );
}

/**
 * Design-tool "inspector" headline. The text is always shown as-is; two thin dashed selection
 * boxes slowly glide between random letters, ghosting the selected letter with corner handles and
 * a small "W × H" label. No hover needed; pauses off-screen or in a hidden tab; still for
 * reduced-motion visitors. Labels are CSS content, so the heading's text stays clean for SEO.
 */
export function InspectorText({ segments, className = "" }: { segments: TextSegment[]; className?: string }) {
  const words: { chars: { c: string; i: number; cls?: string }[] }[] = [];
  let idx = 0;
  for (const seg of segments) {
    for (const part of seg.text.split(/( )/)) {
      if (part === "") continue;
      if (part === " ") {
        words.push({ chars: [] });
        idx++;
        continue;
      }
      const last = words[words.length - 1];
      const chars = Array.from(part).map((c) => ({ c, i: idx++, cls: seg.className }));
      if (last && last.chars.length) last.chars.push(...chars);
      else words.push({ chars });
    }
  }
  // Only real letters get inspected (skip punctuation and hyphens).
  const letterIdx = words.flatMap((w) => w.chars.filter((c) => /[\p{L}\p{N}]/u.test(c.c)).map((c) => c.i));

  const [boxes, setBoxes] = useState<(Box | null)[]>([]);
  const [focus, setFocus] = useState<(number | null)[]>([]);
  const wrap = useRef<HTMLHeadingElement>(null);
  const refs = useRef<Record<number, HTMLSpanElement | null>>({});

  const measure = (i: number): Box | null => {
    const el = refs.current[i];
    if (!el || !wrap.current) return null;
    const a = el.getBoundingClientRect();
    const b = wrap.current.getBoundingClientRect();
    return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height, ch: el.textContent ?? "", marks: randomMarks() };
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (wrap.current) io.observe(wrap.current);

    const current: (number | null)[] = Array(SLOTS).fill(null);
    let slot = 0;
    const step = () => {
      if (visible && !document.hidden) {
        let pick: number;
        let guard = 0;
        do pick = letterIdx[Math.floor(Math.random() * letterIdx.length)];
        while (guard++ < 50 && current.some((c) => c !== null && Math.abs(c - pick) < 8));
        current[slot] = pick;
        setFocus([...current]);
        setBoxes(current.map((c) => (c === null ? null : measure(c))));
        slot = (slot + 1) % SLOTS;
      }
      timers.push(window.setTimeout(step, SLOT_EVERY_MS));
    };
    timers.push(window.setTimeout(step, 900));

    const onResize = () => setBoxes(current.map((c) => (c === null ? null : measure(c))));
    window.addEventListener("resize", onResize);
    return () => {
      timers.forEach(clearTimeout);
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
    // runs once; the text is static
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The <h1> holds only the real text. Boxes, labels and dashed letters live in a sibling
  // decorative layer, so the heading's text stays exactly the sentence (SEO, screen readers).
  return (
    <div className={`relative ${className}`}>
    <h1 ref={wrap}>
      {words.map((w, wi) =>
        w.chars.length === 0 ? (
          <Fragment key={wi}> </Fragment>
        ) : (
          <span key={wi} className="whitespace-nowrap">
            {w.chars.map(({ c, i, cls }) => (
              <span
                key={i}
                ref={(el) => { refs.current[i] = el; }}
                className={`relative inline-block transition-colors duration-700 ${cls ?? ""} ${focus.includes(i) ? "text-transparent" : ""}`}
              >
                {c}
              </span>
            ))}
          </span>
        )
      )}
    </h1>

    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {/* Selected letters, redrawn as dashed outlines */}
      {boxes.map((box, k) =>
        box ? (
          <svg
            key={`g${k}`}
            className="absolute overflow-visible transition-all duration-[800ms] ease-[cubic-bezier(.2,.7,.2,1)]"
            style={{ left: box.x, top: box.y, width: box.w, height: box.h }}
          >
            <text x="50%" y="0.875em" textAnchor="middle" style={{ font: "inherit", fill: "none", stroke: "var(--ink)", strokeWidth: 1.1, strokeDasharray: "3 2.4" }}>
              {box.ch}
            </text>
          </svg>
        ) : null
      )}
      {boxes.map((box, k) =>
        box ? (
          <span
            key={k}
            className="absolute border border-dashed border-[color-mix(in_srgb,var(--ink)_55%,transparent)] transition-all duration-[800ms] ease-[cubic-bezier(.2,.7,.2,1)]"
            style={{ left: box.x - 3, top: box.y + box.h * 0.12, width: box.w + 6, height: box.h * 0.8 }}
          >
            {["-left-[3px] -top-[3px]", "-right-[3px] -top-[3px]", "-left-[3px] -bottom-[3px]", "-right-[3px] -bottom-[3px]"].map((p) => (
              <span key={p} className={`absolute ${p} h-[5px] w-[5px] bg-[var(--ink)]`} />
            ))}
            {box.marks.map((m, mi) => (
              <span
                key={mi}
                className={`absolute h-[5px] w-[5px] transition-all duration-700 ${
                  m.filled ? "bg-[color-mix(in_srgb,var(--ink)_45%,transparent)]" : "border border-[color-mix(in_srgb,var(--ink)_45%,transparent)]"
                }`}
                style={{ left: `${m.x * 100}%`, top: `${m.y * 100}%` }}
              />
            ))}
            <Measure ch={box.ch} w={box.w} h={box.h * 0.8} />
          </span>
        ) : null
      )}
    </div>
    </div>
  );
}
