"use client";

import { useEffect, type MouseEvent } from "react";

type Theme = "light" | "dark";

/** Browser chrome colour per theme; mirrors --paper in 01-tokens.css. */
const CHROME: Record<Theme, string> = { light: "#efece4", dark: "#0b0b0b" };

const root = () => document.documentElement;
const current = (): Theme =>
  root().getAttribute("data-theme") === "dark" ? "dark" : "light";

function syncChrome(theme: Theme) {
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((m) => m.setAttribute("content", CHROME[theme]));
}

function apply(theme: Theme, persist: boolean) {
  root().setAttribute("data-theme", theme);
  if (persist) {
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* private mode: the choice simply won't persist */
    }
  }
  syncChrome(theme);
}

/**
 * Theme switch. DOM-only by design: the theme lives in html[data-theme] (set
 * before paint by the boot script), never in React state, so there is nothing
 * to mismatch on hydration. Both icons render; CSS shows the right one.
 */
export function ThemeToggle({ className }: { className?: string }) {
  // Follow the OS only while the visitor has not chosen explicitly.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      let stored: string | null = null;
      try {
        stored = localStorage.getItem("theme");
      } catch {
        /* ignore */
      }
      if (stored !== "light" && stored !== "dark") {
        apply(mq.matches ? "dark" : "light", false);
      }
    };
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("theme");
    } catch {
      /* ignore */
    }
    if (stored === "light" || stored === "dark") syncChrome(stored);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    const next: Theme = current() === "dark" ? "light" : "dark";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
        finished: Promise<void>;
      };
    };

    if (!doc.startViewTransition || reduce || document.hidden) {
      apply(next, true);
      return;
    }

    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    root().setAttribute("data-theme-vt", "");
    const vt = doc.startViewTransition(() => apply(next, true));
    vt.ready
      .then(() => {
        root().animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 650,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});
    vt.finished
      .catch(() => {})
      .finally(() => root().removeAttribute("data-theme-vt"));
  };

  return (
    <button
      type="button"
      className={["theme-toggle", className].filter(Boolean).join(" ")}
      onClick={onClick}
      aria-label="Switch colour theme"
      title="Switch colour theme"
    >
      <svg viewBox="0 0 24 24" aria-hidden className="theme-ico">
        <circle cx="12" cy="12" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 3.75a8.25 8.25 0 0 1 0 16.5Z" fill="currentColor" className="theme-ico-half" />
      </svg>
    </button>
  );
}
