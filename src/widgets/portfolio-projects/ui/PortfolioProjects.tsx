import Link from "next/link";
import type { ReactNode } from "react";

import { projects, type ProjectItem } from "@/shared/config/portfolio-content";
import { IconArrowNE } from "@/shared/ui/icons";
import { SectionHead } from "@/shared/ui/SectionHead";

function CardBody({ proj, index }: { proj: ProjectItem; index: number }) {
  return (
    <>
      <span className="pj-shape" aria-hidden>
        <span className="pj-inner">
          <span className="pj-fill" />
        </span>
      </span>
      <span className="pj-content">
        <span className="pj-top">
          <span className="pj-num t-serif" aria-hidden>
            {String(index + 1).padStart(2, "0")}
          </span>
          {proj.href ? (
            <span className="pj-arrow" aria-hidden>
              <IconArrowNE />
            </span>
          ) : null}
        </span>
        <span className="pj-title">{proj.title}</span>
        <span className="pj-desc">{proj.description}</span>
        <span className="pj-tech tags">
          {proj.pills.map((p) => (
            <span key={p}>{p}</span>
          ))}
        </span>
      </span>
      <span className="pj-tag t-mono">{proj.tag}</span>
    </>
  );
}

export function PortfolioProjects() {
  return (
    <section className="pj sec" id="projects" data-tone="base">
      <div className="wrap">
        <SectionHead
          id="projects"
          label="Projects"
          title={
            <>
              Some things I’ve <em>built.</em>
            </>
          }
          sub="Products I built and shipped — most of them on my own."
        />
        <ul className="pj-grid">
          {projects.map((proj, index) => {
            let card: ReactNode;
            // Coursework and unpublished work have no public URL: the card
            // renders unlinked rather than shipping an anchor that goes
            // nowhere. Internal routes (case studies) stay in the same tab.
            if (!proj.href) {
              card = (
                <div className="pj-card">
                  <CardBody proj={proj} index={index} />
                </div>
              );
            } else if (proj.href.startsWith("http")) {
              card = (
                <a className="pj-card is-link" href={proj.href} target="_blank" rel="noopener noreferrer">
                  <CardBody proj={proj} index={index} />
                </a>
              );
            } else {
              card = (
                <Link className="pj-card is-link" href={proj.href}>
                  <CardBody proj={proj} index={index} />
                </Link>
              );
            }
            return (
              <li key={proj.title} data-reveal="fade-up" data-delay={String(index % 3)}>
                {card}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
