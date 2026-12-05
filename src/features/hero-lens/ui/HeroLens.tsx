"use client";

import { useEffect } from "react";

import { FULL_MOTION_QUERY } from "@/shared/lib/gsap/motion-prefs";

/** Rest position as a fraction of the stage — mirrors --rest-x/--rest-y in hero.css. */
const REST_X = 0.66;
const REST_Y = 0.8;
/** Points in the trail; the head is index 0. */
const N = 12;

type Pt = { x: number; y: number };

/** Head radius — mirrors --lens-r: clamp(56px, 11vw, 170px) in hero.css. */
const headRadius = () => Math.min(170, Math.max(56, window.innerWidth * 0.11));

/** One circle as an SVG path; all circles share winding, so nonzero = union. */
const circle = (x: number, y: number, r: number) =>
  r < 0.5
    ? ""
    : `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0Z`;

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * The hero lens: clips the blueprint layer to a tapering trail of circles that
 * follows the pointer. Desktop full-motion only; everywhere else the CSS
 * default (a static loupe at the rest position) stands.
 *
 * The rAF loop runs only while something is moving and parks as soon as the
 * trail settles, so an idle page does no work.
 */
export function HeroLens() {
  useEffect(() => {
    const stage = document.querySelector<HTMLElement>("[data-lens-stage]");
    const layer = stage?.querySelector<HTMLElement>("[data-lens-layer]");
    if (!stage || !layer) return;

    const mq = window.matchMedia(FULL_MOTION_QUERY);
    let stop: (() => void) | null = null;

    const start = () => {
      let rect = stage.getBoundingClientRect();
      let R = headRadius();
      const rest = (): Pt => ({ x: rect.width * REST_X, y: rect.height * REST_Y });
      const pts: Pt[] = Array.from({ length: N }, rest);
      let target = rest();
      let pointer: { cx: number; cy: number } | null = null;
      let raf = 0;
      let last = 0;
      let sweep: { t0: number; path: Pt[] } | null = null;
      let swept = false;

      const write = () => {
        let d = "";
        for (let i = N - 1; i >= 0; i--) {
          const r = R * Math.pow(1 - i / N, 0.9);
          d += circle(pts[i].x, pts[i].y, r);
        }
        layer.style.clipPath = `path("${d}")`;
      };

      const sweepAt = (now: number): Pt | null => {
        if (!sweep) return null;
        const seg = 700;
        // rAF timestamps are frame-start times and can precede t0 (taken with
        // performance.now() a moment later): clamp, or the index goes to -1.
        const t = Math.max(0, now - sweep.t0);
        const i = Math.floor(t / seg);
        if (i >= sweep.path.length - 1) {
          sweep = null;
          return null;
        }
        const k = easeInOut((t - i * seg) / seg);
        const a = sweep.path[i];
        const b = sweep.path[i + 1];
        return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
      };

      const frame = (now: number) => {
        const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
        last = now;
        const s = sweepAt(now);
        if (s) target = s;
        else if (!pointer) target = rest();

        const k0 = 1 - Math.exp(-dt * 20);
        const k = 1 - Math.exp(-dt * 15);
        let moving = !!sweep;
        const h = pts[0];
        h.x += (target.x - h.x) * k0;
        h.y += (target.y - h.y) * k0;
        if (Math.abs(target.x - h.x) + Math.abs(target.y - h.y) > 0.1) moving = true;
        for (let i = 1; i < N; i++) {
          const p = pts[i];
          const q = pts[i - 1];
          p.x += (q.x - p.x) * k;
          p.y += (q.y - p.y) * k;
          if (Math.abs(q.x - p.x) + Math.abs(q.y - p.y) > 0.1) moving = true;
        }
        write();
        if (moving) raf = requestAnimationFrame(frame);
        else {
          raf = 0;
          last = 0;
        }
      };

      const wake = () => {
        if (!raf) raf = requestAnimationFrame(frame);
      };

      const fromPointer = () => {
        if (!pointer) return;
        target = { x: pointer.cx - rect.left, y: pointer.cy - rect.top };
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        sweep = null;
        swept = true;
        pointer = { cx: e.clientX, cy: e.clientY };
        fromPointer();
        wake();
      };
      const onLeave = () => {
        pointer = null;
        target = rest();
        wake();
      };
      const onScroll = () => {
        rect = stage.getBoundingClientRect();
        if (pointer) {
          fromPointer();
          wake();
        }
      };
      const onResize = () => {
        rect = stage.getBoundingClientRect();
        R = headRadius();
        if (!pointer) {
          const r = rest();
          pts.forEach((p) => Object.assign(p, r));
          target = r;
        }
        write();
      };

      // One teaching sweep across the surname after the entrance, unless the
      // visitor has already moved the pointer over the hero.
      let sweepTimer = 0;
      const queueSweep = () => {
        sweepTimer = window.setTimeout(() => {
          if (swept || document.hidden) return;
          const surname = stage.querySelector<HTMLElement>(".hero-lockup .hero-last");
          if (!surname) return;
          const lr = surname.getBoundingClientRect();
          rect = stage.getBoundingClientRect();
          const y = lr.top - rect.top + lr.height * 0.5;
          const x0 = lr.left - rect.left;
          sweep = {
            t0: performance.now(),
            path: [
              { ...pts[0] },
              { x: x0 + lr.width * 0.08, y },
              { x: x0 + lr.width * 0.5, y: y - lr.height * 0.15 },
              { x: x0 + lr.width * 0.92, y },
              rest(),
            ],
          };
          swept = true;
          wake();
        }, 1500);
      };
      if (document.documentElement.getAttribute("data-fonts") === "ready") queueSweep();
      else document.fonts?.ready.then(queueSweep);

      write();
      stage.addEventListener("pointermove", onMove);
      stage.addEventListener("pointerleave", onLeave);
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);

      return () => {
        window.clearTimeout(sweepTimer);
        cancelAnimationFrame(raf);
        stage.removeEventListener("pointermove", onMove);
        stage.removeEventListener("pointerleave", onLeave);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        layer.style.clipPath = "";
      };
    };

    const sync = () => {
      stop?.();
      stop = mq.matches ? start() : null;
    };
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      stop?.();
    };
  }, []);

  return null;
}
