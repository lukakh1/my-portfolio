"use client";

import Lenis from "lenis";
import { useEffect } from "react";

import { gsap, ScrollTrigger } from "@/shared/lib/gsap";

import { lenisInstance, scrollToTarget } from "../lib/lenis-instance";

/**
 * The one scroll authority on the page.
 *  - Owns the single Lenis instance (desktop, motion allowed only), driven by
 *    GSAP's ticker so ScrollTrigger and Lenis share one clock.
 *  - Handles same-page `#anchor` links in every mode.
 *  - Owns the single ScrollTrigger refresh after web fonts settle; features
 *    must not call refresh() themselves.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(hover: none)").matches;

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!reduce && !touch) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisInstance.set(lenis);
      if (process.env.NODE_ENV !== "production") {
        (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
      }
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Fonts change line breaks and therefore every measured trigger.
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      if (!a) return;
      // The skip link must do a native jump so focus really moves.
      if (a.classList.contains("skip-link")) return;
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector<HTMLElement>(id);
      if (!el) return;
      e.preventDefault();
      scrollToTarget(el, { focus: true, updateHash: true });
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelled = true;
      document.removeEventListener("click", onClick);
      if (tick) gsap.ticker.remove(tick);
      lenisInstance.set(null);
      lenis?.destroy();
    };
  }, []);

  return null;
}
