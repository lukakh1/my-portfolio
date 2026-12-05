"use client";

import { useEffect } from "react";

import { scrollToTarget } from "@/features/smooth-scroll";
import { FULL_MOTION_QUERY, gsap, ScrollTrigger } from "@/shared/lib/gsap";

/**
 * Full-motion desktop only: turns the experience list into a horizontal
 * gallery. The section's height is CSS-owned (100svh + --xp-travel) and its
 * inner viewport is position:sticky, so anchors and scroll restoration are
 * correct before hydration. This only measures the exact travel and scrubs the
 * track's x. No pin-spacer, no DOM reparenting.
 */
export function ExperienceGallery() {
  useEffect(() => {
    const pin = document.querySelector<HTMLElement>("[data-xp-pin]");
    const track = document.querySelector<HTMLElement>("[data-xp-track]");
    if (!pin || !track) return;

    const mm = gsap.matchMedia();
    mm.add(FULL_MOTION_QUERY, () => {
      const plates = Array.from(track.querySelectorAll<HTMLElement>("[data-xp-plate]"));
      const travel = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const setTravel = () => pin.style.setProperty("--xp-travel", `${travel()}px`);
      setTravel();
      pin.setAttribute("data-gallery", "");

      let active: HTMLElement | null = null;
      const markActive = (x: number) => {
        const mid = window.innerWidth / 2;
        let best: HTMLElement | null = null;
        let bestD = Infinity;
        for (const p of plates) {
          const c = p.offsetLeft + p.offsetWidth / 2 - x;
          const d = Math.abs(c - mid);
          if (d < bestD) {
            bestD = d;
            best = p;
          }
        }
        if (best !== active) {
          active?.classList.remove("is-active");
          best?.classList.add("is-active");
          active = best;
        }
      };

      const tween = gsap.to(track, {
        x: () => -travel(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => markActive(self.progress * travel()),
        },
      });
      ScrollTrigger.addEventListener("refreshInit", setTravel);
      markActive(0);

      // Keyboard: focusing a control on an off-screen plate scrolls the
      // gallery so that plate is centred.
      const onFocus = (e: FocusEvent) => {
        const plate = (e.target as HTMLElement).closest<HTMLElement>("[data-xp-plate]");
        const st = tween.scrollTrigger;
        if (!plate || !st) return;
        const x = Math.min(
          travel(),
          Math.max(0, plate.offsetLeft + plate.offsetWidth / 2 - window.innerWidth / 2),
        );
        scrollToTarget(st.start + x, { immediate: true });
      };
      track.addEventListener("focusin", onFocus);

      return () => {
        track.removeEventListener("focusin", onFocus);
        ScrollTrigger.removeEventListener("refreshInit", setTravel);
        active?.classList.remove("is-active");
        pin.removeAttribute("data-gallery");
        pin.style.removeProperty("--xp-travel");
      };
    });

    return () => mm.revert();
  }, []);

  return null;
}
