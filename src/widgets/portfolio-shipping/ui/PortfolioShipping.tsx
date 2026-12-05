import { shipSteps } from "@/shared/config/portfolio-content";
import { SectionHead } from "@/shared/ui/SectionHead";

/**
 * "How I ship" — what happens to the code after it is written. Four panels
 * that stack on top of each other as you scroll (pure CSS sticky); stacking
 * switches off on short or narrow screens where a panel could outgrow the
 * viewport.
 */
export function PortfolioShipping() {
  return (
    <section className="shp sec" id="shipping" data-tone="inverse">
      <div className="wrap">
        <SectionHead
          id="shipping"
          label="How I ship"
          title={
            <>
              After the <em>merge.</em>
            </>
          }
          sub="Writing the code is half of it. This is the other half."
        />
        <ol className="shp-stack">
          {shipSteps.map((step, i) => (
            <li
              key={step.id}
              className="shp-panel grid"
              style={{ "--i": i } as React.CSSProperties}
            >
              {/* The strip that stays visible once the next panel stacks over this one. */}
              <p className="shp-tab t-mono" aria-hidden>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span>{step.title}</span>
              </p>
              <span className="shp-num t-serif" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="shp-title h3">{step.title}</h3>
              <div className="shp-body">
                <p className="body-lg">{step.body}</p>
                <p className="tags">
                  {step.pills.map((p) => (
                    <span key={p}>{p}</span>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
