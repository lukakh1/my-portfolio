import { ClipboardRoot } from "@/features/clipboard";
import { ExperienceSheet } from "@/features/experience-sheet";
import { RevealRoot } from "@/features/reveal";
import { SmoothScroll } from "@/features/smooth-scroll";
import { PortfolioAbout } from "@/widgets/portfolio-about";
import { PortfolioContact } from "@/widgets/portfolio-contact";
import { PortfolioEducation } from "@/widgets/portfolio-education";
import { PortfolioExperience } from "@/widgets/portfolio-experience";
import { PortfolioFooter } from "@/widgets/portfolio-footer";
import { PortfolioHero } from "@/widgets/portfolio-hero";
import { PortfolioProjects } from "@/widgets/portfolio-projects";
import { PortfolioShipping } from "@/widgets/portfolio-shipping";
import { PortfolioSkills } from "@/widgets/portfolio-skills";
import { PortfolioStatement } from "@/widgets/portfolio-statement";
import { SiteFrame } from "@/widgets/site-frame";

/**
 * Section order is work first, biography later; it must match `sectionIds` in
 * portfolio-content.ts, which numbers the eyebrows and the frame's index.
 * Every section is a server component; behaviour lives in headless client
 * roots that bind to data-* hooks.
 */
export function PortfolioHomePage() {
  return (
    <>
      {/* First focusable node in the document. */}
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <SmoothScroll />
      <RevealRoot />
      <ClipboardRoot />
      <SiteFrame variant="home" />
      {/* tabIndex -1 so the skip link can actually move focus here. */}
      <main id="top" tabIndex={-1}>
        <PortfolioHero />
        {/* Work directly under the hero: a recruiter skimming for thirty
            seconds should reach a job title before the statement band. */}
        <PortfolioExperience />
        <PortfolioProjects />
        <PortfolioStatement />
        <PortfolioSkills />
        <PortfolioShipping />
        <PortfolioAbout />
        <PortfolioEducation />
        <PortfolioContact />
      </main>
      <PortfolioFooter />
      <ExperienceSheet />
    </>
  );
}
