"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { lockPage, unlockPage } from "@/features/smooth-scroll";
import { experience } from "@/shared/config/portfolio-content";
import { IconArrowNE, IconClose } from "@/shared/ui/icons";

const FOCUSABLE = "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";

/**
 * Full-screen detail sheet for one experience entry, opened by any
 * `[data-exp="<id>"]` control. Same data as the list (every bullet, the blurb,
 * every screenshot). Focus is trapped and returned to the opener; Esc closes;
 * the page behind is locked.
 *
 * `data-lenis-prevent` on the scroller: a stopped Lenis still calls
 * preventDefault on every wheel event, which would freeze this scroller too.
 */
export function ExperienceSheet() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [shown, setShown] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const entry = activeId ? (experience.find((e) => e.id === activeId) ?? null) : null;
  const product = entry?.product ?? null;

  const close = useCallback(() => setShown(false), []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const btn = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-exp]");
      if (!btn?.dataset.exp) return;
      openerRef.current = btn;
      setActiveId(btn.dataset.exp);
      requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Lock, trap, Esc while open; unmount after the closing transition.
  useEffect(() => {
    if (!entry) return;
    const dialog = dialogRef.current;
    lockPage();
    const focusables = () =>
      Array.from(dialog?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter(
        (el) => el.offsetParent !== null,
      );
    focusables()[0]?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !dialog?.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      unlockPage();
      openerRef.current?.focus({ preventScroll: true });
    };
  }, [entry, close]);

  useEffect(() => {
    if (shown || !activeId) return;
    const t = window.setTimeout(() => setActiveId(null), 600);
    return () => window.clearTimeout(t);
  }, [shown, activeId]);

  if (!entry || !product) return null;

  let host: string | null = null;
  if (product.url) {
    try {
      host = new URL(product.url).hostname.replace(/^www\./, "");
    } catch {
      host = product.url;
    }
  }

  return (
    <div
      className="sheet"
      data-sheet
      data-tone="inverse"
      data-open={shown ? "" : undefined}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sheet-title"
      ref={dialogRef}
    >
      <div className="sheet-scroll" data-lenis-prevent>
        <div className="sheet-top wrap">
          <p className="t-mono fg-2">{entry.date}</p>
          <button type="button" className="frame-sq" onClick={close}>
            <IconClose />
            <span className="sr-only">Close details</span>
          </button>
        </div>
        <div className="sheet-body wrap">
          <header className="sheet-head">
            <h2 className="sheet-title" id="sheet-title">
              {product.name}
            </h2>
            <p className="sheet-role t-mono">
              {entry.title} · {entry.companyAccent}
              {entry.companySuffix}
            </p>
          </header>
          <div className="sheet-cols">
            <div className="sheet-text">
              <p className="sheet-blurb body-lg">{product.blurb}</p>
              <ul className="sheet-bullets">
                {entry.bullets.map((b, i) =>
                  typeof b === "string" ? (
                    <li key={i}>{b}</li>
                  ) : (
                    <li key={i}>
                      <strong>{b.strong}</strong>
                      {b.rest}
                    </li>
                  ),
                )}
              </ul>
              {product.url ? (
                <a className="btn btn--solid" href={product.url} target="_blank" rel="noopener noreferrer">
                  {host}
                  <IconArrowNE />
                </a>
              ) : null}
            </div>
            <div className="sheet-shots">
              {product.images.map((src, i) => (
                <figure key={src} className="sheet-shot">
                  <Image
                    src={src}
                    alt={`${product.name} screenshot ${i + 1}`}
                    width={1440}
                    height={900}
                    sizes="(min-width: 1024px) 50vw, 92vw"
                  />
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
