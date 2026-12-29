import Image from "next/image";
import { Project } from "@/types/project";
import { Container } from "@/components/shared/Container";
import { TechStackTags } from "@/components/projects/TechStackTags";

const categoryLabels: Record<Project["category"], string> = {
  branding: "Branding",
  web: "Web",
  product: "Product",
  campaign: "Campaign",
};

interface ProjectHeroProps {
  project: Project;
}

/**
 * Case study hero: category/year eyebrow, title, client, summary, live
 * link, tags, and the cover image.
 */
export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <section className="border-b border-white/10 pb-16">
      <div className="relative isolate flex min-h-[70svh] items-end overflow-hidden pb-10 pt-32">
        <Image src={project.coverImage.src} alt={project.coverImage.alt} fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/50 to-burgundy/20" />
        <Container>
          <h1 className="max-w-5xl text-5xl font-medium leading-none text-white sm:text-7xl lg:text-8xl">{project.title}</h1>
        </Container>
      </div>
      <Container className="pt-10">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.15em] text-white/40">
              <span>{categoryLabels[project.category]}</span>
              <span aria-hidden="true">&middot;</span>
              {project.client ? (
                <>
                  <span>{project.client}</span>
                  <span aria-hidden="true">&middot;</span>
                </>
              ) : null}
              <span>{project.year}</span>
            </div>



            <p className="max-w-2xl text-base text-white/60 sm:text-lg">{project.summary}</p>

            <div className="flex flex-wrap items-center gap-4">
              <TechStackTags tags={project.tags} />
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 text-sm font-medium text-white underline underline-offset-4 hover:text-white/80"
                >
                  Visit live site
                  <span aria-hidden="true">&rarr;</span>
                </a>
              ) : null}
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
