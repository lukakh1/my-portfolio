import type Lenis from "lenis";

import { lockScroll, unlockScroll } from "@/shared/lib/scroll-lock";

// Shared handle to the live Lenis instance. Lenis only exists in full-motion
// desktop mode; every helper below falls back to native scrolling without it.
let current: Lenis | null = null;

export const lenisInstance = {
  get: () => current,
  set: (l: Lenis | null) => {
    current = l;
  },
};

const reduceMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type ScrollOpts = {
  /** Jump without animating (e.g. while an opaque overlay hides the page). */
  immediate?: boolean;
  /** Move keyboard focus to the target afterwards (anchor navigation). */
  focus?: boolean;
  /** Reflect the target id in the URL. */
  updateHash?: boolean;
};

/**
 * One way to scroll to a section or a pixel offset, whether or not Lenis is
 * running. Honours CSS scroll-padding-top in both paths.
 */
export function scrollToTarget(
  target: HTMLElement | number,
  { immediate = false, focus = false, updateHash = false }: ScrollOpts = {},
) {
  const lenis = current;
  const instant = immediate || reduceMotion();

  if (lenis) {
    lenis.scrollTo(target, { immediate: instant, force: true });
  } else if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: instant ? "instant" : "smooth" });
  } else {
    target.scrollIntoView({ behavior: instant ? "instant" : "smooth", block: "start" });
  }

  if (typeof target !== "number") {
    if (updateHash && target.id) {
      history.replaceState(null, "", `#${target.id}`);
    }
    if (focus) {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  }
}

/** Freeze the page behind an overlay (menu, detail sheet). Reference counted. */
export function lockPage() {
  current?.stop();
  lockScroll();
}

export function unlockPage() {
  unlockScroll();
  current?.start();
}
