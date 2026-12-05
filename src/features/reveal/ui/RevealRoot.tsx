"use client";

import { useEffect } from "react";

import { SplitText } from "@/shared/lib/gsap";

/**
 * Runs the four reveal primitives declared in markup with `data-reveal`:
 *   lines   — SplitText lines rise out of a mask
 *   wipe    — a solid block covers the text, then slides off
 *   fade-up — body text
 *   rule    — a hairline draws across
 * `data-delay="n"` staggers by n × 80ms (via --d).
 *
 * All motion is CSS transitions between two states; this root only splits
 * lines and flips `.is-in` when an element enters. Elements already above the
 * viewport (a mid-page reload) are shown instantly. Under reduced motion the
 * CSS has no hidden states, so this is a no-op visually.
 */
export function RevealRoot() {
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("data-hydrated", "");

    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    for (const el of nodes) {
      const d = el.dataset.delay;
      if (d) el.style.setProperty("--d", d);
    }

    // Split line reveals once the real fonts are in, so the breaks are final.
    // autoSplit re-splits on resize / late font loads; onSplit re-indexes.
    const splits: SplitText[] = [];
    const lineNodes = nodes.filter((el) => el.dataset.reveal === "lines");
    let cancelled = false;
    const split = () => {
      if (cancelled) return;
      for (const el of lineNodes) {
        splits.push(
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "rv-line",
            autoSplit: true,
            aria: "auto",
            onSplit(self) {
              self.lines.forEach((line, i) =>
                (line as HTMLElement).style.setProperty("--i", String(i)),
              );
              el.setAttribute("data-split", "");
            },
          }),
        );
      }
    };
    if (!document.fonts || document.fonts.status === "loaded") split();
    else document.fonts.ready.then(split);

    const show = (el: HTMLElement, instant: boolean) => {
      if (instant) el.classList.add("is-instant");
      el.classList.add("is-in");
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          show(entry.target as HTMLElement, false);
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );

    // Above the viewport (mid-page reload): show instantly. Already on screen
    // at load: play the entrance now. Below: wait until it scrolls in.
    for (const el of nodes) {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0) show(el, true);
      else if (r.top < window.innerHeight) requestAnimationFrame(() => show(el, false));
      else io.observe(el);
    }

    return () => {
      cancelled = true;
      io.disconnect();
      splits.forEach((s) => s.revert());
    };
  }, []);

  return null;
}
