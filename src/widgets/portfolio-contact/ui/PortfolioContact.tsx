import { contactEmail, sectionNumber, urls } from "@/shared/config/portfolio-content";
import { IconArrowNE } from "@/shared/ui/icons";

/**
 * Contact. The email is set to fill the measure; its size comes from the
 * character count (the address can be overridden per environment, so no
 * measured constant would survive) — see contact.css.
 */
export function PortfolioContact() {
  return (
    <section className="ct" id="contact" data-tone="accent">
      <div className="ct-inner wrap">
        <header className="ct-head grid">
          <p className="sec-index t-mono" data-reveal="fade-up">
            <b>{sectionNumber("contact")}</b>
            <span>Contact</span>
          </p>
          <h2 className="h2" data-reveal="lines" data-delay="1">
            Get in <em>touch.</em>
          </h2>
          <p className="sec-sub body-lg" data-reveal="fade-up" data-delay="2">
            Open to remote full-stack roles and freelance work. Email is the
            fastest way to reach me.
          </p>
        </header>

        <div className="ct-email-wrap" style={{ "--chars": contactEmail.length } as React.CSSProperties}>
          <a className="ct-email" href={urls.mailto} data-reveal="fade-up">
            {contactEmail}
          </a>
        </div>

        <div className="ct-actions" data-reveal="fade-up">
          <a className="btn ct-btn-solid" href={urls.mailto}>
            Email me
          </a>
          <a className="btn" href={urls.linkedin} target="_blank" rel="noopener noreferrer">
            Connect on LinkedIn
            <IconArrowNE />
          </a>
          <a className="btn" href={urls.github} target="_blank" rel="noopener noreferrer">
            See more on GitHub
            <IconArrowNE />
          </a>
          <button className="btn" type="button" data-copy={contactEmail}>
            Copy email
          </button>
          <span className="sr-only" role="status" data-copy-status />
        </div>

        <dl className="ct-grid">
          <div className="ct-item">
            <dt className="t-mono">Email</dt>
            <dd>
              <a className="link" href={urls.mailto}>
                {contactEmail}
              </a>
            </dd>
          </div>
          <div className="ct-item">
            <dt className="t-mono">Phone</dt>
            <dd>
              <a className="link" href={urls.tel}>
                (+995) 591 193 540
              </a>
            </dd>
          </div>
          <div className="ct-item">
            <dt className="t-mono">GitHub</dt>
            <dd>
              <a className="link" href={urls.github} target="_blank" rel="noopener noreferrer">
                github.com/lukakh1
              </a>
            </dd>
          </div>
          <div className="ct-item">
            <dt className="t-mono">Location</dt>
            <dd>Tbilisi, Georgia · UTC+4</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
