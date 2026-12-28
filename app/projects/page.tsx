import { Suspense } from "react";
import type { ProjectCategory } from "@/types/project";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectFilter } from "@/components/projects/ProjectFilter";
import { buildMetadata } from "@/lib/metadata";
import { getPublicProjects } from "@/lib/public-content";

export const metadata = buildMetadata({
  title: "Work",
  description: "Selected ProjectDelta work across software development, UI/UX design, branding, and digital experiences.",
  path: "/projects",
});
export const revalidate = 30;

const validCategories: ProjectCategory[] = ["branding", "web", "product", "campaign"];

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const requestedCategory = params.category;
  const activeCategory = requestedCategory && validCategories.includes(requestedCategory as ProjectCategory)
    ? requestedCategory as ProjectCategory
    : undefined;
  const projects = await getPublicProjects();
  const filteredProjects = projects
    .filter((project) => activeCategory ? project.category === activeCategory : true)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="py-16 sm:py-24">
      <Container>
        <SectionTitle as="h1" eyebrow="Work" title="Case studies" description="Selected engagements across strategy, design, and development." />
        <div className="mt-10"><Suspense fallback={null}><ProjectFilter /></Suspense></div>
        {filteredProjects.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => <ProjectCard key={project.id} project={project} priority={index < 3} />)}
          </div>
        ) : <p className="mt-16 text-sm text-white/40">No published projects found in this category yet.</p>}
      </Container>
    </div>
  );
}
