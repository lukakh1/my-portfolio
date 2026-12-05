/**
 * Single source of truth for motion bail-outs. CSS duplicates
 * FULL_MOTION_QUERY in src/shared/styles/core/05-motion.css (CSS cannot import
 * it); change both together.
 *
 * Full motion = desktop width, a real mouse, and motion allowed. That is the
 * only mode with the hero lens, the sticky gallery and the scroll-scrubbed
 * statement. Touch and small screens get reveals only; reduced motion gets a
 * static page.
 */
export const FULL_MOTION_QUERY =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const matches = (q: string) =>
  typeof window !== "undefined" && window.matchMedia(q).matches;

export const prefersReducedMotion = () => matches(REDUCED_MOTION_QUERY);

export const isTouchLike = () => matches("(hover: none)");

export const fullMotionOk = () => matches(FULL_MOTION_QUERY);
