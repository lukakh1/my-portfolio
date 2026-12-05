import { skillCategories } from "@/shared/config/portfolio-content";
import { SectionHead } from "@/shared/ui/SectionHead";

/** An editorial index, not a card grid: one hairline row per category. */
export function PortfolioSkills() {
  return (
    <section className="stk sec" id="skills" data-tone="base">
      <div className="wrap">
        <SectionHead
          id="skills"
          label="Skills"
          title={
            <>
              My <em>stack.</em>
            </>
          }
          sub="The tools I reach for day-to-day."
        />
        <ol className="stk-list">
          {skillCategories.map((cat, i) => (
            <li key={cat.id} className="stk-row grid">
              <span className="stk-rule rule" data-reveal="rule" aria-hidden />
              <span className="stk-idx t-mono" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="stk-title">
                {cat.title}
                {cat.subtitle ? <span className="stk-sub"> {cat.subtitle}</span> : null}
              </h3>
              <p className="stk-items" data-reveal="fade-up">
                {cat.pills.map((p) => (
                  <span key={p}>{p}</span>
                ))}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
