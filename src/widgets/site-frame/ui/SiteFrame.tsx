import Link from "next/link";

import { FrameClock, FrameRuntime } from "@/features/frame-runtime";
import { ResumePrintButton } from "@/features/print-resume";
import { SiteMenuRoot } from "@/features/site-menu";
import { ThemeToggle } from "@/features/theme";
import {
  contactEmail,
  navLinks,
  sectionIds,
  sectionNumber,
  urls,
  type SectionId,
} from "@/shared/config/portfolio-content";
import { IconArrowDown, IconArrowNE, IconClose } from "@/shared/ui/icons";

function Wordmark({ home }: { home: boolean }) {
  const inner = (
    <>
      <span className="frame-mark-first">Luka</span>
      <span className="frame-mark-last">Khimshiashvili</span>
    </>
  );
  return home ? (
    <a className="frame-mark" href="#top" aria-label="Luka Khimshiashvili, back to top">
      {inner}
    </a>
  ) : (
    <Link className="frame-mark" href="/" aria-label="Luka Khimshiashvili, home">
      {inner}
    </Link>
  );
}

function Menu() {
  return (
    <div
      id="site-menu"
      className="menu"
      data-menu
      data-tone="inverse"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      hidden
    >
      <div className="menu-top wrap">
        <span className="t-mono fg-2">Index</span>
        <button type="button" className="frame-sq" data-menu-close>
          <IconClose />
          <span className="sr-only">Close menu</span>
        </button>
      </div>
      <nav className="menu-nav wrap" aria-label="Sections">
        <ol>
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href}>
                <span className="menu-num t-mono">
                  {sectionNumber(l.href.slice(1) as SectionId)}
                </span>
                <span className="menu-label">{l.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="menu-foot wrap">
        <ResumePrintButton className="btn btn--solid">
          Download résumé
          <IconArrowDown />
        </ResumePrintButton>
        <a className="btn" href={urls.github} target="_blank" rel="noopener noreferrer">
          GitHub
          <IconArrowNE />
        </a>
        <a className="btn" href={urls.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
          <IconArrowNE />
        </a>
        <a className="menu-email t-mono link" href={urls.mailto}>
          {contactEmail}
        </a>
        <ThemeToggle className="frame-sq menu-theme" />
      </div>
    </div>
  );
}

/**
 * The persistent corner frame that replaces a nav bar: wordmark top-left,
 * actions top-right, status bottom-left, section index bottom-right.
 * Each half takes the tone of the section underneath it (FrameRuntime).
 */
export function SiteFrame({ variant = "home" }: { variant?: "home" | "case" }) {
  const home = variant === "home";
  return (
    <>
      <div className="frame" data-frame>
        <div className="frame-top" data-frame-top data-over="base">
          <Wordmark home={home} />
          <div className="frame-actions">
            {home ? (
              <a className="btn btn--solid frame-cta" href="#contact">
                Get in touch
              </a>
            ) : null}
            <ThemeToggle className="frame-sq frame-theme" />
            {home ? (
              <button
                type="button"
                className="frame-sq frame-menu-btn"
                data-menu-open
                aria-expanded="false"
                aria-controls="site-menu"
              >
                <span className="frame-burger" aria-hidden>
                  <i />
                  <i />
                </span>
                <span className="sr-only">Menu</span>
              </button>
            ) : null}
          </div>
        </div>
        {home ? (
          <div className="frame-bottom" data-frame-bottom data-over="base">
            <p className="frame-chip t-mono">
              <span className="frame-dot" aria-hidden />
              Open to remote work
            </p>
            <p className="frame-chip t-mono">
              Tbilisi <FrameClock />
            </p>
            <p className="frame-chip frame-index t-mono" aria-hidden>
              <span data-frame-index>01</span>
              <span className="fg-2">/ {String(sectionIds.length).padStart(2, "0")}</span>
              <span className="frame-bar">
                <i data-frame-progress />
              </span>
            </p>
          </div>
        ) : null}
      </div>
      {home ? <Menu /> : null}
      <FrameRuntime />
      {home ? <SiteMenuRoot /> : null}
    </>
  );
}
