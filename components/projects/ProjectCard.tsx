import Link from "next/link";
import Image from "next/image";
import { Project } from "@/types/project";
import { TechStackTags } from "@/components/projects/TechStackTags";

const categoryLabels: Record<Project["category"], string> = {
  branding: "Branding",
  web: "Web",
  product: "Product",
  campaign: "Campaign",
};

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

/**
 * Single project preview card used in the /projects grid.
 */
export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col gap-4 rounded-2xl border border-white/10 p-3 transition-colors hover:border-white/30"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white/5">
        <Image
          src={project.coverImage.src}
          alt={project.coverImage.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-col gap-2 px-1 pb-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-[0.15em] text-white/40">
            {categoryLabels[project.category]}
          </span>
          <span className="text-xs text-white/40">{project.year}</span>
        </div>

        <h3 className="text-xl font-medium tracking-tight text-white">{project.title}</h3>
        <p className="text-sm text-white/60">{project.summary}</p>

        <TechStackTags tags={project.tags.slice(0, 3)} className="mt-1" />
      </div>
    </Link>
  );
}
