"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "abcdefghkmnpqrstuvwxyz#%&@";

/**
 * Text that briefly swaps one or two letters for random glyphs every few seconds while on screen,
 * like a signal glitch. The real text stays in the DOM; nothing moves for reduced-motion visitors.
 */
export function GlitchText({ text, every = 3200 }: { text: string; every?: number }) {
  const chars = Array.from(text);
  const [swap, setSwap] = useState<Record<number, string>>({});
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (ref.current) io.observe(ref.current);
    const letters = chars.map((c, i) => (c === " " ? -1 : i)).filter((i) => i >= 0);
    const timers: number[] = [];
    const tick = () => {
      if (visible && !document.hidden) {
        const picks = [letters[Math.floor(Math.random() * letters.length)], letters[Math.floor(Math.random() * letters.length)]];
        let frames = 0;
        const flicker = () => {
          const s: Record<number, string> = {};
          for (const p of picks) s[p] = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          setSwap(s);
          if (++frames < 7) timers.push(window.setTimeout(flicker, 70));
          else setSwap({});
        };
        flicker();
      }
      timers.push(window.setTimeout(tick, every));
    };
    timers.push(window.setTimeout(tick, 900));
    return () => {
      timers.forEach(clearTimeout);
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span ref={ref} className="relative inline-block">
      <span className={Object.keys(swap).length ? "opacity-0" : ""}>{text}</span>
      {Object.keys(swap).length > 0 && (
        <span aria-hidden="true" className="absolute inset-0 whitespace-pre">
          {chars.map((c, i) => (
            <span key={i} className={swap[i] ? "inline-block skew-x-[-8deg] text-[var(--red)]" : ""}>
              {swap[i] ?? c}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
