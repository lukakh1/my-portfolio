"use client";

import { useEffect } from "react";

import { sectionIds } from "@/shared/config/portfolio-content";

/**
 * Keeps the fixed frame legible and informative:
 *  - copies the tone of whatever section sits under the top band and under
 *    the bottom band onto that half of the frame (data-over), so the corner
 *    controls always use the right foreground for the background behind them;
 *  - writes the current section number and the scroll progress.
 * Everything here reacts to scroll; nothing runs while the page is still.
 */
export function FrameRuntime() {
  useEffect(() => {
    const top = document.querySelector<HTMLElement>("[data-frame-top]");
    const bottom = document.querySelector<HTMLElement>("[data-frame-bottom]");
    const indexEl = document.querySelector<HTMLElement>("[data-frame-index]");
    const bar = document.querySelector<HTMLElement>("[data-frame-progress]");
    const toned = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]")).filter(
      (el) => !el.closest("[data-frame], [data-menu], [data-sheet]"),
    );
    if (!top || !toned.length) return;

    // Thin horizontal bands just inside the top and bottom of the viewport.
    const band = (rootMargin: string, onHit: (el: HTMLElement) => void) => {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) onHit(e.target as HTMLElement);
        },
        { rootMargin, threshold: 0 },
      );
      toned.forEach((el) => io.observe(el));
      return io;
    };

    const topIO = band("-3% 0px -96.5% 0px", (el) => {
      top.dataset.over = el.dataset.tone ?? "base";
      const i = sectionIds.indexOf(el.id as (typeof sectionIds)[number]);
      if (indexEl && i >= 0) indexEl.textContent = String(i + 1).padStart(2, "0");
    });
    const bottomIO = bottom
      ? band("-96.5% 0px -3% 0px", (el) => {
          bottom.dataset.over = el.dataset.tone ?? "base";
        })
      : null;

    let raf = 0;
    const progress = () => {
      raf = 0;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(progress);
    };
    progress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      topIO.disconnect();
      bottomIO?.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
