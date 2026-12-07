import { kiuCoursePills } from "@/shared/config/portfolio-content";
import { SectionHead } from "@/shared/ui/SectionHead";

export function PortfolioEducation() {
  return (
    <section className="edu sec" id="education" data-tone="base">
      <div className="wrap">
        <SectionHead
          id="education"
          label="Education"
          title={
            <>
              Theory and <em>practice,</em> side by side.
            </>
          }
          sub="A CS degree I'm finishing alongside the day job — and where the infrastructure work happened."
        />

        <article className="edu-row grid" data-reveal="fade-up">
          <span className="edu-rule rule" data-reveal="rule" aria-hidden />
          <div className="edu-head">
            <p className="edu-labels t-mono">
              <span className="edu-label--strong">Expected June 2027</span>
              <span>B.Sc. Computer Science</span>
            </p>
            <h3 className="edu-school h3">Kutaisi International University</h3>
            <p className="edu-deg fg-2">B.Sc. Computer Science · Kutaisi, Georgia</p>
            <p className="edu-note-strong">
              <strong>100% tuition scholarship</strong> — earned via national exam results.
            </p>
          </div>
          <div className="edu-body">
            <p>
              A rigorous CS foundation built alongside the day job —
              algorithms and data structures, software engineering, operating
              systems and systems programming, computer architecture,
              databases and theory of computation, taught in English.
            </p>
            <p>
              For the{" "}
              <strong>DevOps and Software Engineering practical courses</strong>{" "}
              I set up and ran an AWS deployment stack from scratch — EC2 on
              Ubuntu, nginx as reverse proxy, a load balancer, CloudFront,
              RDS MySQL, Memcached and Docker — used by students and faculty
              across the year.
            </p>
            <div className="edu-courses">
              <p className="t-mono fg-2">Coursework</p>
              <p className="edu-list">
                {kiuCoursePills.map((pill) => (
                  <span key={pill}>{pill}</span>
                ))}
              </p>
            </div>
          </div>
        </article>

        <article className="edu-row grid" data-reveal="fade-up">
          <span className="edu-rule rule" data-reveal="rule" aria-hidden />
          <div className="edu-head">
            <p className="edu-labels t-mono">
              <span className="edu-label--strong">National exam high achiever</span>
              <span>Graduated 2022</span>
            </p>
            <h3 className="edu-school h3">Komarovi Physics &amp; Mathematics School</h3>
            <p className="edu-deg fg-2">High School Diploma · Tbilisi, Georgia</p>
            <p className="edu-note-strong">
              National-exam results that translated directly into a full
              university scholarship.
            </p>
          </div>
          <div className="edu-body">
            <p>
              Six years in the{" "}
              {/* Explicit {" "} after </strong>: the text node that follows
                  spans several lines, and the JSX transform trims its leading
                  whitespace — which rendered "Physicsstream at Komarovi". */}
              <strong>Mathematics &amp; Physics</strong>{" "}
              stream at Komarovi — public school N199, one of Georgia&apos;s
              most selective. Entry is by examination from the seventh grade,
              and the specialization runs ten mathematics and physics
              examinations a year.
            </p>
            <p>
              I took my first developer job in 2019, three years before
              finishing here, and worked full-time through the rest of
              school — attending for exams and when attendance was required.
              The national exams at the end of it covered my university
              tuition in full.
            </p>
            <div className="edu-courses">
              <p className="t-mono fg-2">Focus</p>
              <p className="edu-list">
                <span>Mathematics</span>
                <span>Physics</span>
                <span>National exams, 2022</span>
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
