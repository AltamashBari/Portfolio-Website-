import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { FloatingRow } from "@/components/sections/FloatingRow";
import { WorkDesk } from "@/components/sections/WorkDesk";
import { getFeaturedProjects } from "@/lib/projects";

/**
 * Homepage "Selected work": a clickable architect's desk, followed by the same
 * drifting rows used on /projects, scoped to featured projects. Each object on
 * the desk scrolls to its row. Groups with no featured project are left out.
 */
export function FeaturedProjects() {
  const featured = getFeaturedProjects();
  const groups = [
    {
      key: "architecture" as const,
      label: "Architecture",
      rowLabel: "Architectural Projects",
      direction: "left" as const,
      speed: 32,
      projects: featured.filter((p) => p.workType === "Architectural"),
    },
    {
      key: "interiors" as const,
      label: "Interior design",
      rowLabel: "Interior Design",
      direction: "right" as const,
      speed: 28,
      projects: featured.filter((p) => p.workType === "Interior"),
    },
    {
      key: "competitions" as const,
      label: "Competitions",
      rowLabel: "Design Competition Entries",
      direction: "left" as const,
      speed: 38,
      projects: featured.filter((p) => p.workType === "Competition"),
    },
  ].filter((g) => g.projects.length > 0);

  return (
    <section id="work" className="bg-canvas py-[var(--spacing-section)]">
      <Container>
        <Reveal className="flex flex-wrap items-baseline justify-between gap-4 border-t border-stone pt-8">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.6rem)] font-medium leading-none tracking-[-0.01em]">
            Selected work
          </h2>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm text-ink/70 transition-colors hover:text-olive"
          >
            All projects
            <ArrowRight
              size={16}
              className="transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1 group-hover:scale-125"
            />
          </Link>
        </Reveal>
      </Container>

      <WorkDesk groups={groups.map(({ key, label, projects }) => ({ key, label, projects }))} />

      <div className="mt-14 lg:mt-20">
        {groups.map((g) => (
          <div key={g.key} id={`work-${g.key}`} className="border-t border-stone">
            <FloatingRow
              label={g.rowLabel}
              projects={g.projects}
              direction={g.direction}
              speed={g.speed}
              numbered={false}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
