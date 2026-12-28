import { cn } from "@/lib/helpers";

interface TechStackTagsProps {
  tags: string[];
  className?: string;
}

/**
 * Renders a project's tag list (services/technologies/disciplines used)
 * as a row of pill badges. Purely presentational — no fabricated data,
 * only whatever is present on the project record.
 */
export function TechStackTags({ tags, className }: TechStackTagsProps) {
  if (tags.length === 0) return null;

  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-white/70"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
