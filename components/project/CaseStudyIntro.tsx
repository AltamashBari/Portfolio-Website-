import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { CaseStudy } from "@/lib/caseStudies";

/** Key numbers, then the whole project in one minute. */
export function CaseStudyIntro({ study }: { study: CaseStudy }) {
  const { facts, brief } = study;
  return (
    <section className="cs-intro" aria-label="Project summary">
      <Container>
        <dl className="cs-facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.value}</dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </dl>
        <Reveal>
          <h2 className="mt-16 font-display text-[clamp(1.8rem,3.6vw,2.9rem)] font-medium leading-[1.1] text-ink">
            The project in one minute
          </h2>
          <div className="cs-brief">
            <div>
              <h3>Challenge</h3>
              <p>{brief.challenge}</p>
            </div>
            <div>
              <h3>Approach</h3>
              <p>{brief.approach}</p>
            </div>
            <div>
              <h3>Result</h3>
              <p>{brief.result}</p>
            </div>
          </div>
          <p className="cs-role">
            <strong>My role</strong> {brief.role}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
