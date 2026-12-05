import Image from "next/image";

import { ExperienceGallery } from "@/features/experience-gallery";
import { experience, type ExperienceEntry } from "@/shared/config/portfolio-content";
import { IconArrowNE } from "@/shared/ui/icons";
import { SectionHead } from "@/shared/ui/SectionHead";

function Bullet({ item }: { item: ExperienceEntry["bullets"][number] }) {
  if (typeof item === "string") return <li>{item}</li>;
  return (
    <li>
      <strong>{item.strong}</strong>
      {item.rest}
    </li>
  );
}

function Plate({ entry, index }: { entry: ExperienceEntry; index: number }) {
  const product = entry.product;
  const shots = product?.images.slice(0, 2) ?? [];
  return (
    <li className="xp-plate" data-xp-plate>
      <article className="xp-card" aria-labelledby={`xp-${entry.id}`}>
        <header className="xp-head t-mono">
          <span className="xp-num t-serif" aria-hidden>
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="xp-date">{entry.date}</span>
          {entry.badge ? <span className="xp-badge">{entry.badge}</span> : null}
          {product ? <span className="xp-product">{product.name}</span> : null}
        </header>

        <h3 className="xp-company" id={`xp-${entry.id}`}>
          <span className="xp-org">{entry.companyAccent}</span>
          <span className="xp-suffix">{entry.companySuffix}</span>
        </h3>
        <p className="xp-role">{entry.title}</p>

        {shots.length ? (
          <div className="xp-shots">
            {shots.map((src, i) => (
              <figure key={src} className={`xp-shot xp-shot--${i}`}>
                <Image
                  src={src}
                  alt={`${product?.name} screenshot ${i + 1}`}
                  width={1440}
                  height={900}
                  sizes={i === 0 ? "(min-width: 1024px) 44vw, 88vw" : "(min-width: 1024px) 22vw, 88vw"}
                />
              </figure>
            ))}
          </div>
        ) : null}

        <ul className="xp-bullets">
          {entry.bullets.map((b, i) => (
            <Bullet key={`${entry.id}-${i}`} item={b} />
          ))}
        </ul>
        {product ? <p className="xp-blurb fg-2">{product.blurb}</p> : null}

        {product ? (
          <button
            type="button"
            className="btn xp-open"
            data-exp={entry.id}
            aria-label={`View details: ${product.name}, ${entry.title} at ${entry.companyAccent}`}
          >
            View details
            <IconArrowNE />
          </button>
        ) : null}
      </article>
    </li>
  );
}

/**
 * The server-rendered list is the source of truth (every bullet and blurb, no
 * JS needed). In full-motion desktop mode the same markup becomes a sticky
 * horizontal gallery scrubbed by vertical scroll (ExperienceGallery).
 */
export function PortfolioExperience() {
  return (
    <section className="xp" id="experience" data-tone="base">
      <div className="xp-pin" data-xp-pin>
        <div className="xp-viewport">
          <div className="xp-track wrap" data-xp-track>
            <div className="xp-intro">
              <SectionHead
                id="experience"
                label="Experience"
                title={
                  <>
                    Where I’ve <em>worked.</em>
                  </>
                }
                sub="Six teams since 2019 — mobile apps first, full-stack products now."
              />
            </div>
            <ol className="xp-list">
              {experience.map((entry, i) => (
                <Plate key={entry.id} entry={entry} index={i} />
              ))}
            </ol>
          </div>
        </div>
      </div>
      <ExperienceGallery />
    </section>
  );
}
