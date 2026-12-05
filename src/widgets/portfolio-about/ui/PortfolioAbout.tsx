import { profileRows, yearsShippingWord } from "@/shared/config/portfolio-content";
import { SectionHead } from "@/shared/ui/SectionHead";

export function PortfolioAbout() {
  return (
    <section className="ab sec" id="about" data-tone="base">
      <div className="wrap">
        <SectionHead
          id="about"
          label="About"
          title={
            <>
              Building since <em>2019.</em>
            </>
          }
          sub="The short version of how I got here."
        />

        <div className="ab-grid grid">
          <aside className="ab-card" data-reveal="fade-up">
            <p className="ab-card-label t-mono fg-2">Profile</p>
            <p className="ab-name">Luka Khimshiashvili</p>
            <dl className="ab-rows">
              {profileRows.map((row) => (
                <div key={row.key} className="ab-row">
                  <dt className="t-mono fg-2">{row.key}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="ab-story">
            <p className="ab-lead" data-reveal="fade-up">
              I&apos;m a full-stack software engineer with{" "}
              <span className="h-accent">
                {yearsShippingWord()} years of professional experience
              </span>
              . I started at 15, writing React Native apps for a studio in
              Tbilisi, and haven&apos;t stopped shipping since.
            </p>
            <p data-reveal="fade-up">
              Most of my work is in the JavaScript ecosystem: Next.js and React
              on the front, Node with Express or NestJS behind it, PostgreSQL
              underneath. I&apos;ve built the core surfaces of a browser-based
              PDF platform used by 100,000 people a month, an NFT ticketing
              marketplace end to end, the admin tooling for a smart-TV network,
              and a handful of mobile apps.
            </p>
            <p data-reveal="fade-up">
              I work the way a team works — merge requests both ways, reviewing
              other people&apos;s code as well as having mine reviewed, building
              from designer handoffs, and being the one who gets called when
              production breaks. What I&apos;ve picked up alongside the product
              work is <span className="h-accent">what happens after the merge</span>
              : I write the GitLab pipelines that gate my own code — lint,
              typecheck, tests, dependency scanning, secret detection — because
              I used to find those problems at deploy time instead.
            </p>
            <p data-reveal="fade-up">
              I&apos;ve deployed to Vercel, Render and Supabase in production.
              I&apos;ve also stood up a full server stack from scratch — EC2,
              nginx, a load balancer, CloudFront, RDS and Memcached — though
              that one was university coursework rather than a production
              system.
            </p>
            <p data-reveal="fade-up">
              I studied Computer Science at{" "}
              <strong>Kutaisi International University</strong> on a full
              scholarship, finishing in 2026, alongside the day job rather than
              instead of it. I&apos;m currently at <strong>Alien Lab</strong>,
              where I&apos;ve built two of the company&apos;s products on my own.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
