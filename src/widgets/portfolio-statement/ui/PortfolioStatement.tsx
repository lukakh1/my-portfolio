import Image from "next/image";

import { StatementScrub } from "@/features/statement-scrub";
import { experience, heroRoles, stats } from "@/shared/config/portfolio-content";

/** The tech strip that used to scroll on its own; now it moves only with scroll. */
const MARQUEE_ITEMS = [
  "Next.js",
  "React",
  "React Native",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "GitLab CI",
  "Docker",
  "shipping since 2019",
];

/**
 * One confident marker stroke, drawn by scroll: a hand-drawn loop that circles
 * the plate the way an editor circles the thing that matters, overshooting its
 * own start. viewBox 0 0 1200 700; the plate sits roughly in 300–900 × 160–540.
 */
const STROKE =
  "M262 214 C392 104 842 92 968 214 C1084 326 1018 548 804 598 C566 652 248 626 182 474 C124 338 254 176 530 146 C668 132 800 142 902 176";

function Line({ items, className, dir }: { items: readonly string[]; className: string; dir: 1 | -1 }) {
  // Rendered twice so a scroll-driven shift never exposes an empty edge.
  const run = (key: string) => (
    <span className="st-run" key={key}>
      {items.map((t) => (
        <span key={t} className="st-item">
          {t}
        </span>
      ))}
    </span>
  );
  return (
    <div className={`st-line ${className}`} data-st-line={dir}>
      {run("a")}
      {run("b")}
    </div>
  );
}

export function PortfolioStatement() {
  const plate = experience[0].product?.images[0];
  return (
    <section className="statement" id="statement" data-tone="inverse">
      <div className="st-stage" data-st-stage>
        <div className="st-sticky">
          <div className="st-lines" aria-hidden>
            <Line items={MARQUEE_ITEMS} className="st-line--serif" dir={1} />
            <Line items={heroRoles} className="st-line--sans" dir={-1} />
          </div>
          {plate ? (
            <figure className="st-plate" data-st-plate>
              <Image
                src={plate}
                alt="MeetReferral, one of the two products built solo at Alien Lab"
                width={1440}
                height={900}
                sizes="(min-width: 1024px) 52vw, 92vw"
              />
            </figure>
          ) : null}
          <svg className="st-stroke" viewBox="0 0 1200 700" aria-hidden preserveAspectRatio="xMidYMid meet">
            <path d={STROKE} pathLength={1} data-st-stroke />
          </svg>
        </div>
      </div>

      <div className="st-body wrap">
        <p className="st-text" data-st-words>
          I build web and mobile products end to end — <em>Next.js</em> and React on
          the front, Node and <em>PostgreSQL</em> behind them, and the CI and deploys
          that get them into <em>production</em>. Currently at <em>Alien Lab</em>,
          where I&apos;ve built two of the company&apos;s products on my own.
        </p>

        <ul className="st-stats">
          {stats.map((s, i) => (
            <li key={s.label} data-reveal="fade-up" data-delay={String(i)}>
              <span className="st-num">
                <span data-count={s.value}>{s.value}</span>
                {s.suffix}
              </span>
              <span className="st-label t-mono">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <StatementScrub />
    </section>
  );
}
