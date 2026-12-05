import { StatementScrub } from "@/features/statement-scrub";
import { heroRoles, stats } from "@/shared/config/portfolio-content";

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
 * One confident marker stroke, drawn by scroll: a long underline that sweeps
 * under the moving type and whips back at the end. viewBox 0 0 1200 160.
 */
const STROKE =
  "M24 110 C268 84 628 62 1004 58 C1084 57 1152 61 1180 68 C1098 82 978 98 858 120";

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
  return (
    <section className="statement" id="statement" data-tone="inverse">
      <div className="st-stage" data-st-stage>
        <div className="st-sticky">
          <div className="st-lines" aria-hidden>
            <Line items={MARQUEE_ITEMS} className="st-line--serif" dir={1} />
            <Line items={heroRoles} className="st-line--sans" dir={-1} />
            <svg className="st-stroke" viewBox="0 0 1200 160" preserveAspectRatio="xMidYMid meet">
              <path d={STROKE} pathLength={1} data-st-stroke />
            </svg>
          </div>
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
