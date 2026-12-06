"use client";

import { useEffect } from "react";
import { SECTIONS, SectionId, idForPath, pathFor } from "@/lib/sections";

const SCROLL_LOCK_MS = 1100; // ignore scroll-spy while a smooth scroll we started is running

function scrollToSection(id: SectionId, behavior: ScrollBehavior) {
  if (id === "top") return window.scrollTo({ top: 0, behavior });
  document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
}

/**
 * Clean section URLs on a one-page site:
 * - clicking a link to /work, /about… smooth-scrolls there and pushes the clean URL (no #hash);
 * - opening /about directly (or going back/forward) lands on that section;
 * - while you scroll, the address bar quietly follows the section you're reading.
 */
export function SectionRouter() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const smooth: ScrollBehavior = reduce ? "auto" : "smooth";
    let lockUntil = 0;

    // Landing on /about etc.: jump to the section once layout has settled.
    const initial = idForPath(location.pathname);
    if (initial && initial !== "top") requestAnimationFrame(() => scrollToSection(initial, "auto"));

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      const id = idForPath(url.pathname);
      if (!id) return;
      e.preventDefault();
      lockUntil = Date.now() + SCROLL_LOCK_MS;
      if (location.pathname !== url.pathname) history.pushState({ id }, "", url.pathname);
      scrollToSection(id, smooth);
    };

    const onPop = () => {
      const id = idForPath(location.pathname);
      if (id) {
        lockUntil = Date.now() + SCROLL_LOCK_MS;
        scrollToSection(id, smooth);
      }
    };

    // Address bar follows the section in the middle of the screen.
    const ids: SectionId[] = ["top", ...SECTIONS.map((s) => s.id)];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockUntil) return;
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          const path = pathFor(en.target.id as SectionId);
          if (location.pathname !== path) history.replaceState(history.state, "", path);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
      io.disconnect();
    };
  }, []);
  return null;
}
