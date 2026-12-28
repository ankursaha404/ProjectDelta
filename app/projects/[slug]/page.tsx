import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { ChallengeSection } from "@/components/projects/ChallengeSection";
import { SolutionSection } from "@/components/projects/SolutionSection";
import { ResultSection } from "@/components/projects/ResultSection";
import { Container } from "@/components/shared/Container";
import { getPublicProject, getPublicProjects, getPublicServices } from "@/lib/public-content";

export const revalidate = 30;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getPublicProject(slug);
  if (!project) return buildMetadata({ title: "Project not found", path: `/projects/${slug}`, noIndex: true });
  return buildMetadata({ title: project.title, description: project.summary, path: `/projects/${project.slug}`, image: project.coverImage.src });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [project, projects, services] = await Promise.all([
    getPublicProject(slug), getPublicProjects(), getPublicServices(),
  ]);
  if (!project) notFound();

  const relatedProjects = projects
    .filter((item) => item.id !== project.id && item.category === project.category)
    .slice(0, 2);

  return (
    <article>
      <ProjectHero project={project} />
      <ChallengeSection project={project} />
      <SolutionSection project={project} />
      <ResultSection project={project} services={services} />
      {relatedProjects.length > 0 && (
        <section className="border-t border-white/10 py-16 sm:py-20">
          <Container>
            <h2 className="text-sm font-medium uppercase tracking-[0.15em] text-white/40">More work</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {relatedProjects.map((related) => (
                <Link key={related.id} href={`/projects/${related.slug}`} className="group flex flex-col gap-2 rounded-2xl border border-white/10 p-6 transition-colors hover:border-white/30">
                  <span className="text-xs font-medium uppercase tracking-[0.15em] text-white/40">{related.year || ""}</span>
                  <span className="text-lg font-medium text-white">{related.title}</span>
                  <span className="text-sm text-white/60">{related.summary}</span>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}
    </article>
  );
}
