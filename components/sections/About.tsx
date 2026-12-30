import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { IdCard } from "@/components/sections/IdCard";
import { Toolkit } from "@/components/sections/Toolkit";
import { certifications, experience, profile, skillGroups } from "@/lib/content";

const [degree, ...school] = profile.degree.split(", ");
const languages = skillGroups.find((g) => g.label === "Languages")?.items ?? [];
const training = certifications.filter((c) => c.image);

/** About, laid out as a one-glance CV: ID card, profile and record, toolkit. */
export function About() {
  return (
    <section id="about" className="cv-sheet py-[var(--spacing-section)]">
      <Container>
        <Reveal>
          <h2 className="max-w-[24ch] text-balance font-display text-[clamp(1.9rem,4vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.01em]">
            I read architecture with a curious lens, and design to evoke emotion, spark curiosity,
            and connect people.
          </h2>
        </Reveal>

        <div className="mt-12 grid items-start gap-x-12 gap-y-16 md:grid-cols-[300px_1fr] lg:mt-16 xl:grid-cols-[300px_1fr_300px] xl:gap-x-16">
          <IdCard />

          <Reveal className="md:pt-24">
            <div className="space-y-5 leading-relaxed text-brown">
              <p>{profile.intro}</p>
              <p>
                He treats every model as the single source of truth for a project: understand the
                design intent, resolve the clashes, and keep architecture, structure, and MEP
                speaking the same language from LOD400 through to as-built.
              </p>
              <p>
                He also builds his own Revit tools and AI playbooks, so repetitive work moves faster and
                follows the same standard every time.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href="/resume">View and save CV</Button>
              <Button href="/#contact" variant="ghost" withArrow={false}>
                Get in touch
              </Button>
            </div>

            <div className="mt-12 grid gap-10 border-t border-stone pt-10 sm:grid-cols-2">
              <div>
                <h3 className="cv-label">Experience</h3>
                <ul className="cv-list">
                  {experience.map((item) => (
                    <li key={item.period}>
                      <span className="tabular">{item.period}</span>
                      <strong>{item.organisation}</strong>
                      {item.role.replace(" | ", ", ")}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-10">
                <div>
                  <h3 className="cv-label">Education</h3>
                  <ul className="cv-list">
                    <li>
                      <strong>{degree}</strong>
                      {school.join(", ")}
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="cv-label">Autodesk training</h3>
                  <ul className="cv-list">
                    {training.map((c) => (
                      <li key={c.title}>
                        <strong>{c.title.split(": ")[0]}</strong>
                        {c.title.split(": ")[1]}, {c.year}.{" "}
                        <a href={c.image} target="_blank" rel="noreferrer" className="text-ink underline underline-offset-4 hover:text-olive">
                          View certificate
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="cv-label">Languages</h3>
                  <p className="text-sm text-brown">{languages.join(", ")}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="md:col-start-2 xl:col-start-3 xl:pt-24">
            <Toolkit />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
