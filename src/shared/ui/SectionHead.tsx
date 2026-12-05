import type { ReactNode } from "react";

import { sectionNumber, type SectionId } from "@/shared/config/portfolio-content";

type Props = {
  id: SectionId;
  label: string;
  /** The h2. Wrap the one accent word in <em>. */
  title: ReactNode;
  sub?: ReactNode;
  className?: string;
};

/** Index · heading · subline. The number derives from the section's position. */
export function SectionHead({ id, label, title, sub, className }: Props) {
  return (
    <header className={["sec-head grid", className].filter(Boolean).join(" ")}>
      <p className="sec-index t-mono" data-reveal="fade-up">
        <b>{sectionNumber(id)}</b>
        <span>{label}</span>
      </p>
      <h2 className="h2" data-reveal="lines" data-delay="1">
        {title}
      </h2>
      {sub ? (
        <p className="sec-sub body-lg" data-reveal="fade-up" data-delay="2">
          {sub}
        </p>
      ) : null}
    </header>
  );
}
