import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/** Downloads the generated résumé (public/resume.pdf — see resume/README.md). */
export function ResumePrintButton({ children, className }: Props) {
  return (
    <a className={className} href="/resume.pdf" download="Luka-Khimshiashvili-Resume.pdf">
      {children}
    </a>
  );
}
