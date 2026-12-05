"use client";

import { Fragment, useEffect, useRef, useState } from "react";

const SLOT_EVERY_MS = 2400; // a selection box glides to a new letter every 2.4 s (two boxes, taking turns)
const SLOTS = 2;

export interface TextSegment {
  text: string;
  className?: string;
}

type Box = { x: number; y: number; w: number; h: number; ch: string };

/**
 * Design-tool "inspector" headline. The text is always shown as-is; two thin dashed selection
 * boxes slowly glide between random letters, ghosting the selected letter with corner handles and
 * a small "W × H" label. No hover needed; pauses off-screen or in a hidden tab; still for
 * reduced-motion visitors. Labels are CSS content, so the heading's text stays clean for SEO.
 */
export function InspectorText({ segments }: { segments: TextSegment[] }) {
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
  const wrap = useRef<HTMLSpanElement>(null);
  const refs = useRef<Record<number, HTMLSpanElement | null>>({});

  const measure = (i: number): Box | null => {
    const el = refs.current[i];
    if (!el || !wrap.current) return null;
    const a = el.getBoundingClientRect();
    const b = wrap.current.getBoundingClientRect();
    return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height, ch: el.textContent ?? "" };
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

  return (
    <span ref={wrap} className="relative">
      {words.map((w, wi) =>
        w.chars.length === 0 ? (
          <Fragment key={wi}> </Fragment>
        ) : (
          <span key={wi} className="whitespace-nowrap">
            {w.chars.map(({ c, i, cls }) => (
              <span
                key={i}
                ref={(el) => { refs.current[i] = el; }}
                className={`inline-block transition-colors duration-1000 ${cls ?? ""} ${
                  focus.includes(i) ? "text-transparent [-webkit-text-stroke:1px_color-mix(in_srgb,var(--ink)_55%,transparent)]" : ""
                }`}
              >
                {c}
              </span>
            ))}
          </span>
        )
      )}

      {boxes.map((box, k) =>
        box ? (
          <span
            key={k}
            aria-hidden="true"
            className="pointer-events-none absolute border border-dashed border-[color-mix(in_srgb,var(--ink)_55%,transparent)] transition-all duration-[1200ms] ease-[cubic-bezier(.2,.7,.2,1)]"
            style={{ left: box.x - 3, top: box.y + box.h * 0.12, width: box.w + 6, height: box.h * 0.8 }}
          >
            {["-left-[3px] -top-[3px]", "-right-[3px] -top-[3px]", "-left-[3px] -bottom-[3px]", "-right-[3px] -bottom-[3px]"].map((p) => (
              <span key={p} className={`absolute ${p} h-[5px] w-[5px] bg-[var(--ink)]`} />
            ))}
            <span className="absolute -right-3 top-1/2 h-1 w-1 bg-[color-mix(in_srgb,var(--ink)_40%,transparent)]" />
            {/* Label via CSS content: visible, but never part of the heading text. */}
            <span
              data-label={`${box.ch}  ${Math.round(box.w)} × ${Math.round(box.h * 0.8)}`}
              className="absolute -top-5 left-0 whitespace-pre font-mono text-[10px] font-normal tracking-normal text-[var(--muted)] before:content-[attr(data-label)]"
            />
          </span>
        ) : null
      )}
    </span>
  );
}
