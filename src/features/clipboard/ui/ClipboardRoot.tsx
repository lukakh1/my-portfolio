"use client";

import { useEffect } from "react";

/**
 * Global copy-to-clipboard for any `[data-copy]` element. Confirms by setting
 * `data-copied` (CSS overlays "Copied" without touching the label, so nothing
 * re-flows) and by announcing in the nearest `[data-copy-status]` live region.
 */
export function ClipboardRoot() {
  useEffect(() => {
    const timers = new Map<HTMLElement, number>();
    const onClick = async (e: MouseEvent) => {
      const btn = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-copy]");
      if (!btn) return;
      e.preventDefault();
      const text = btn.dataset.copy ?? "";
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        return;
      }
      btn.setAttribute("data-copied", "");
      const status = document.querySelector<HTMLElement>("[data-copy-status]");
      if (status) status.textContent = `Copied ${text} to the clipboard`;
      window.clearTimeout(timers.get(btn));
      timers.set(
        btn,
        window.setTimeout(() => {
          btn.removeAttribute("data-copied");
          if (status) status.textContent = "";
        }, 1800),
      );
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return null;
}
