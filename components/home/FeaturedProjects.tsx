import Link from "next/link";
import Image from "next/image";
import { getPublicProjects } from "@/lib/public-content";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { SectionWrapper } from "@/components/shared/SectionWrapper";

/** Renders featured work from published Supabase project records. */
export async function FeaturedProjects() {
  const projects = await getPublicProjects();
  const items = projects.filter((project) => project.featured).sort((a, b) => a.order - b.order);

  if (items.length === 0) return null;

  return (
    <SectionWrapper id="work" divider="top">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle eyebrow="Selected work" title="Recent projects" className="sm:max-w-xl" />
          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-white/70 hover:text-white"
          >
            View all work
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M3 11L11 3M11 3H4M11 3V10"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {items.map((project) => (
            <Link key={project.id} href={`/projects/${project.slug}`} className="group flex flex-col gap-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-white/5">
                <Image
                  src={project.coverImage.src}
                  alt={project.coverImage.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-medium text-white">{project.title}</h3>
                  <p className="text-sm text-white/50">
                    {[project.client, project.year].filter(Boolean).join(" — ")}
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-wide text-white/60">
                  {project.category}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
