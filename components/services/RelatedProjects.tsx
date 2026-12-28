import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/project";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";

interface RelatedProjectsProps {
  serviceId: string;
  limit?: number;
  projects: Project[];
}

export function RelatedProjects({ serviceId, limit = 3, projects }: RelatedProjectsProps) {
  const related = projects
    .filter((project) => project.serviceIds.includes(serviceId))
    .sort((a, b) => a.order - b.order)
    .slice(0, limit);

  if (related.length === 0) return null;

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionTitle eyebrow="Related work" title="Projects using this service" className="mb-12" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((project) => (
            <Link key={project.id} href={`/projects/${project.slug}`} className="group flex flex-col gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
                <Image
                  src={project.coverImage.src}
                  alt={project.coverImage.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium uppercase tracking-[0.15em] text-white/40">{project.client}</span>
                <h3 className="text-lg font-medium tracking-tight text-white transition-colors group-hover:text-white/80">
                  {project.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
