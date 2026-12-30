import type { CaseStudy, Fact, Shot } from "./caseStudies";
import { profile } from "./content";
import type { Project, ProjectImage } from "./types";

export interface Slide {
  kind: "cover" | "facts" | "brief" | "content" | "end";
  title: string;
  kicker?: string;
  points?: string[];
  facts?: Fact[];
  shots?: Shot[];
  /** Proportional bar above the figures, one colour per part. */
  bar?: { value: number; color: string }[];
}

/** Headings that support the page but would slow a presentation down. */
const SKIP = /sources|credits|contribution|materials & detailing|key professional/i;

function toShot(image: ProjectImage): Shot {
  return { src: image.src, width: image.width, height: image.height, alt: image.alt, caption: image.caption };
}

/** First sentences of a paragraph, as short talking points. */
function talkingPoints(body: string): string[] {
  const sentences = body.match(/[^.!?]+[.!?]+(?=\s|$)/g) ?? [body];
  return sentences.slice(0, 3).map((s) => s.trim());
}

/** Turns a project into slides: cover, numbers, the brief, one per topic, close. */
export function buildSlides(project: Project, study?: CaseStudy): Slide[] {
  const slides: Slide[] = [
    {
      kind: "cover",
      title: project.title,
      kicker: `${project.location}, ${project.year}`,
      shots: [toShot(project.cover)],
      points: study ? [study.brief.role] : [project.summary],
    },
  ];

  if (study) {
    slides.push({ kind: "facts", title: "The project in numbers", facts: study.facts });
    slides.push({
      kind: "brief",
      title: "The project in one minute",
      points: [study.brief.challenge, study.brief.approach, study.brief.result],
    });
    for (const block of study.blocks) {
      let shots: Shot[] = [];
      if (block.type === "tower") shots = [block.slideShot];
      else if (block.type === "options") shots = block.options.map((o) => o.shots[0]);
      else if (block.type === "tabs") shots = [block.tabs[0].shot];
      else if (block.type === "compare") {
        shots = [block.before, block.after].map((s) => ({ ...s.shot, caption: s.label }));
      }
      else if (block.type === "gallery") shots = block.shots.slice(0, 4);
      if (block.slideShots) shots = block.slideShots;
      const facts =
        block.type === "bars"
          ? block.parts.map((p) => ({ value: p.value.toLocaleString("en-US"), label: `${p.label} (${block.unit})` }))
          : block.type === "register"
            ? block.groups.map((g) => ({ value: String(g.counts.reduce((a, b) => a + b, 0)), label: `${g.name} sheets` }))
            : undefined;
      const bar = block.type === "bars" ? block.parts.map((p) => ({ value: p.value, color: p.color })) : undefined;
      slides.push({ kind: "content", title: block.title, points: block.points, shots, facts, bar });
    }
  }

  // Sheets that carry a client's copyright notice stay out of the slides.
  if (!study?.replacesStory && project.slug !== "sky-residences-expo-city-dubai") {
    project.story.forEach((block, i) => {
      if (!block.heading || SKIP.test(block.heading)) return;
      const images = block.images?.length ? block.images.slice(0, 4) : project.gallery[i] ? [project.gallery[i]] : [];
      if (images.length === 0 && project.story.length > 5) return;
      slides.push({
        kind: "content",
        title: block.heading.replace(/^\d+\s*[—-]\s*/, ""),
        points: talkingPoints(block.body),
        shots: (images.length ? images : [project.cover]).map(toShot),
      });
    });
  }

  slides.push({ kind: "end", title: "Thank you", points: [profile.name, profile.email, profile.phoneUAE] });
  return slides;
}
