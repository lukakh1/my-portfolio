"use client";

import { useEffect } from "react";

import {
  FULL_MOTION_QUERY,
  REDUCED_MOTION_QUERY,
  gsap,
  SplitText,
} from "@/shared/lib/gsap";

/**
 * Drives the statement section, all of it tied to scroll position:
 *  - the two type lines cross in opposite directions behind the plate,
 *  - the plate grows from .62 to full size,
 *  - the accent stroke draws itself,
 *  - the paragraph's words go from faint to full as it passes,
 *  - the stats count up once when they first enter (any motion-allowed mode).
 * Without full motion the section is static: lines in place, plate full size,
 * stroke drawn, text solid.
 */
export function StatementScrub() {
  useEffect(() => {
    const stage = document.querySelector<HTMLElement>("[data-st-stage]");
    const text = document.querySelector<HTMLElement>("[data-st-words]");
    if (!stage || !text) return;

    const mm = gsap.matchMedia();
    mm.add(FULL_MOTION_QUERY, () => {
      const lines = stage.querySelectorAll<HTMLElement>("[data-st-line]");
      const plate = stage.querySelector<HTMLElement>("[data-st-plate]");
      const stroke = stage.querySelector<SVGPathElement>("[data-st-stroke]");

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: stage, start: "top top", end: "bottom bottom", scrub: true },
      });
      lines.forEach((line) => {
        const dir = Number(line.dataset.stLine) || 1;
        tl.fromTo(line, { xPercent: dir > 0 ? 0 : -25 }, { xPercent: dir > 0 ? -25 : 0 }, 0);
      });
      if (plate) tl.fromTo(plate, { scale: 0.62 }, { scale: 1, duration: 0.8 }, 0);
      if (stroke) tl.fromTo(stroke, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6 }, 0.3);

      const split = SplitText.create(text, { type: "words", wordsClass: "st-word" });
      gsap.fromTo(
        split.words,
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: text, start: "top 80%", end: "bottom 50%", scrub: true },
        },
      );
      return () => split.revert();
    });

    // Count the stats up once, the first time they enter.
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    let io: IntersectionObserver | null = null;
    if (!window.matchMedia(REDUCED_MOTION_QUERY).matches && counters.length) {
      const below = counters.filter((el) => el.getBoundingClientRect().top > window.innerHeight);
      below.forEach((el) => (el.textContent = "0"));
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const el = e.target as HTMLElement;
            const to = Number(el.dataset.count);
            const obj = { v: 0 };
            gsap.to(obj, {
              v: to,
              duration: 1.4,
              ease: "expo.out",
              onUpdate: () => (el.textContent = String(Math.round(obj.v))),
            });
            io?.unobserve(el);
          }
        },
        { threshold: 0.6 },
      );
      below.forEach((el) => io?.observe(el));
    }

    return () => {
      mm.revert();
      io?.disconnect();
      counters.forEach((el) => (el.textContent = el.dataset.count ?? el.textContent));
    };
  }, []);

  return null;
}
