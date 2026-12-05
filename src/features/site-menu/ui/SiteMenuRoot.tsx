"use client";

import { useEffect } from "react";

import { lockPage, scrollToTarget, unlockPage } from "@/features/smooth-scroll";

const FOCUSABLE = "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";

/**
 * Opens and closes the full-screen menu ([data-menu]) rendered by the frame.
 * Focus is trapped while open and returned to the opener on close; Esc closes;
 * the page behind is locked. A section link jumps instantly while the opaque
 * overlay still hides the page, then the overlay fades away — nobody watches
 * the page whip past.
 */
export function SiteMenuRoot() {
  useEffect(() => {
    const menu = document.querySelector<HTMLElement>("[data-menu]");
    const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
    if (!menu || !openBtn) return;

    let isOpen = false;
    let opener: HTMLElement | null = null;
    let hideTimer = 0;

    const focusables = () =>
      Array.from(menu.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close(true);
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !menu.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    const open = () => {
      if (isOpen) return;
      isOpen = true;
      window.clearTimeout(hideTimer);
      opener = document.activeElement as HTMLElement | null;
      menu.hidden = false;
      lockPage();
      openBtn.setAttribute("aria-expanded", "true");
      document.documentElement.setAttribute("data-menu-open", "");
      // Two frames so the closed state is painted before the transition.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => menu.setAttribute("data-open", "")),
      );
      focusables()[0]?.focus({ preventScroll: true });
      document.addEventListener("keydown", onKey);
    };

    function close(restoreFocus: boolean) {
      if (!isOpen) return;
      isOpen = false;
      document.removeEventListener("keydown", onKey);
      unlockPage();
      openBtn!.setAttribute("aria-expanded", "false");
      document.documentElement.removeAttribute("data-menu-open");
      menu!.removeAttribute("data-open");
      hideTimer = window.setTimeout(() => {
        if (!isOpen) menu!.hidden = true;
      }, 700);
      if (restoreFocus) opener?.focus({ preventScroll: true });
    }

    const onOpenClick = () => (isOpen ? close(true) : open());

    const onMenuClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("[data-menu-close]")) {
        close(true);
        return;
      }
      const link = t.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const target = document.querySelector<HTMLElement>(link.getAttribute("href")!);
      if (!target) return;
      e.preventDefault();
      close(false);
      scrollToTarget(target, { immediate: true, focus: true, updateHash: true });
    };

    openBtn.addEventListener("click", onOpenClick);
    menu.addEventListener("click", onMenuClick);
    return () => {
      openBtn.removeEventListener("click", onOpenClick);
      menu.removeEventListener("click", onMenuClick);
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(hideTimer);
      if (isOpen) unlockPage();
    };
  }, []);

  return null;
}
