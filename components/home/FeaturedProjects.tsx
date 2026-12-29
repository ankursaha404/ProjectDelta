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

        <div className="flex flex-col gap-20 lg:gap-32">
          {items.map((project, i) => (
            <Link key={project.id} href={`/projects/${project.slug}`} className="group grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
              <div className={`reveal-img relative aspect-[16/10] overflow-hidden bg-burgundy lg:col-span-8 ${i % 2 ? "lg:order-2" : ""}`}>
                <Image
                  src={project.coverImage.src}
                  alt={project.coverImage.alt}
                  fill
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-3 border-t border-champagne/40 pt-5 lg:col-span-4">
                <h3 className="font-display text-3xl text-white sm:text-4xl">{project.title}</h3>
                <p className="text-sm leading-relaxed text-white/70">{project.summary}</p>
                <p className="text-sm text-champagne">{[project.client, project.year, project.category].filter(Boolean).join(", ")}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
