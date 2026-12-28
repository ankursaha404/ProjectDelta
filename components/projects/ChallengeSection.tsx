import { Project } from "@/types/project";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";

interface ChallengeSectionProps {
  project: Project;
}

/**
 * Frames the client's brief/problem at the start of the engagement.
 * Sourced from the project's `summary` field — no invented narrative.
 */
export function ChallengeSection({ project }: ChallengeSectionProps) {
  return (
    <section className="py-16 sm:py-20">
      <Container size="narrow">
        <SectionTitle eyebrow="The Challenge" title={project.client ? `Where ${project.client} started` : "Where it started"} />
        <p className="mt-6 text-lg leading-relaxed text-white/70 sm:text-xl">{project.summary}</p>
      </Container>
    </section>
  );
}
