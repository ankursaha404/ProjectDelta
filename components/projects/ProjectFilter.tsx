"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { ProjectCategory } from "@/types/project";
import { cn } from "@/lib/helpers";

const categories: { value: ProjectCategory | "all"; label: string }[] = [
  { value: "all", label: "All work" },
  { value: "branding", label: "Branding" },
  { value: "web", label: "Web" },
  { value: "product", label: "Product" },
  { value: "campaign", label: "Campaign" },
];

/**
 * Category filter for the projects index. Reads/writes the `category`
 * search param so the filtered view is linkable and shareable, while the
 * page itself does the actual filtering server-side.
 */
export function ProjectFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "all";

  function handleSelect(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      params.delete("category");
    } else {
      params.set("category", value);
    }
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap gap-2"
    >
      {categories.map((category) => {
        const isActive = activeCategory === category.value;
        return (
          <button
            key={category.value}
            type="button"
            onClick={() => handleSelect(category.value)}
            aria-pressed={isActive}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              isActive
                ? "border-white bg-white text-black"
                : "border-white/15 text-white/60 hover:border-white/40 hover:text-white",
            )}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
