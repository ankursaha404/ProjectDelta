import { Project } from "@/types/project";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { TechStackTags } from "@/components/projects/TechStackTags";

interface SolutionSectionProps {
  project: Project;
}

/**
 * Describes the approach and what was built. Sourced from the project's
 * `description` field, with the discipline tags shown alongside it.
 */
export function SolutionSection({ project }: SolutionSectionProps) {
  return (
    <section className="border-t border-white/10 py-16 sm:py-20">
      <Container size="narrow">
        <SectionTitle eyebrow="The Solution" title="What we built" />
        <p className="mt-6 text-lg leading-relaxed text-white/70 sm:text-xl">{project.description}</p>
        <TechStackTags tags={project.tags} className="mt-8" />
      </Container>
    </section>
  );
}
