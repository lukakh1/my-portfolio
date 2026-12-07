import { HeroLens } from "@/features/hero-lens";
import { ResumePrintButton } from "@/features/print-resume";
import { heroRoles, stats, urls } from "@/shared/config/portfolio-content";
import { IconArrowDown, IconArrowNE } from "@/shared/ui/icons";

const SURNAME = "Khimshiashvili";

/**
 * The blueprint: an aria-hidden duplicate of the lockup drawn as outlines with
 * its construction lines and measured annotations. It sits on an opaque
 * background over the real name and is visible only inside the lens (a static
 * loupe without JS / on touch; a pointer-following trail on desktop).
 * Every annotation is a true fact from the content config.
 */
function HeroBlueprint() {
  const notes = [
    { k: "Since", v: "2019" },
    { k: "Stack", v: "Next.js / NestJS / Express" },
    { k: "Based", v: "Tbilisi · UTC+4" },
    { k: "At", v: "41.72°N 44.78°E" },
  ];
  return (
    <div className="hero-bp" aria-hidden data-lens-layer>
      <svg className="hero-bp-grid" width="100%" height="100%">
        <defs>
          <pattern id="hero-bp-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0V48" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-bp-grid)" />
      </svg>

      <span className="bp-reg bp-reg--tl" />
      <span className="bp-reg bp-reg--tr" />
      <span className="bp-reg bp-reg--bl" />
      <span className="bp-reg bp-reg--br" />

      <p className="bp-fig t-mono t-mono-sm">Fig. 01 — Name, constructed</p>

      <ul className="bp-notes t-mono t-mono-sm">
        {notes.map((n) => (
          <li key={n.k}>
            <span className="bp-note-k">{n.k}</span>
            <span className="bp-note-v">{n.v}</span>
          </li>
        ))}
      </ul>

      <ul className="bp-stats t-mono t-mono-sm">
        {stats.map((s) => (
          <li key={s.label}>
            <span className="bp-stat-v">
              {s.value}
              {s.suffix}
            </span>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>

      <div className="hero-lockup">
        <div className="hero-name">
          <span className="hero-first">Luka</span>{" "}
          <span className="hero-last">
            <span className="hero-last-in">
              <i className="bp-m bp-m--cap" data-label="Cap height" />
              <i className="bp-m bp-m--x" data-label="x-height" />
              <i className="bp-m bp-m--base" data-label="Baseline" />
              {SURNAME.split("").map((ch, i) => (
                <span key={i} className="bp-g">
                  {ch}
                </span>
              ))}
            </span>
          </span>
        </div>
        <p className="bp-dim t-mono t-mono-sm">
          <span>14 glyphs</span>
          <span>Archivo 900 · wdth 72</span>
          <span>Fit to measure</span>
        </p>
      </div>
    </div>
  );
}

export function PortfolioHero() {
  const [lead, ...rest] = heroRoles;
  return (
    <section className="hero" id="hero" data-tone="base">
      <div className="hero-top wrap">
        <p className="hero-role t-mono" data-reveal="fade-up">
          {lead}
        </p>
        <ul className="hero-meta t-mono" data-reveal="fade-up" data-delay="1">
          <li>Tbilisi, Georgia · UTC+4</li>
          <li>B.Sc. Computer Science, exp. 2027</li>
          <li>Remote-first</li>
        </ul>
      </div>

      <div className="hero-stage wrap" data-lens-stage>
        <div className="hero-lockup">
          <h1 className="hero-name">
            <span className="hero-first">Luka</span>{" "}
            <span className="hero-last">
              <span className="hero-last-in">{SURNAME}</span>
            </span>
          </h1>
        </div>
        <HeroBlueprint />
      </div>

      <div className="hero-foot wrap">
        <span className="rule hero-rule" data-reveal="rule" data-delay="2" />
        <ul className="hero-roles t-mono" data-reveal="fade-up" data-delay="3">
          {rest.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <div className="hero-cta" data-reveal="fade-up" data-delay="4">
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
        </div>
      </div>

      <HeroLens />
    </section>
  );
}
