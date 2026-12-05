import { FooterYear } from "@/features/footer-year";

/** Shared by both routes. The surname returns, giant and cropped by the edge. */
export function PortfolioFooter({ backHref = "#top" }: { backHref?: string }) {
  return (
    <footer className="ft" data-tone="accent">
      <div className="ft-row wrap t-mono">
        <p>
          © <FooterYear /> Luka Khimshiashvili — built with Next.js, React, and
          TypeScript.
        </p>
        <a className="link" href={backHref}>
          Back to top
        </a>
      </div>
      <div className="ft-mark-wrap" aria-hidden>
        <p className="ft-mark">Khimshiashvili</p>
      </div>
    </footer>
  );
}
