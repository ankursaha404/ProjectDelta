"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Service, ServiceCategory } from "@/types/service";
import { ServiceCard, categoryLabels } from "@/components/services/ServiceCard";
import { cn } from "@/lib/helpers";

interface ServiceFilterProps {
  services: Service[];
}

type CategoryFilter = "all" | ServiceCategory;

const allCategories: CategoryFilter[] = ["all", "strategy", "design", "development", "growth"];

function normalize(value: string): string {
  return value.toLowerCase().trim();
}

export function ServiceFilter({ services }: ServiceFilterProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");

  const availableCategories = useMemo(() => {
    const present = new Set(services.map((service) => service.category));
    return allCategories.filter((category) => category === "all" || present.has(category));
  }, [services]);

  const filteredServices = useMemo(() => {
    const normalizedQuery = normalize(query);

    return services.filter((service) => {
      const matchesCategory = activeCategory === "all" || service.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = normalize(`${service.title} ${service.shortDescription} ${service.description}`);
      return haystack.includes(normalizedQuery);
    });
  }, [services, activeCategory, query]);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter services by category">
          {availableCategories.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "border-white bg-white text-black"
                    : "border-white/10 text-white/60 hover:border-white/30 hover:text-white",
                )}
              >
                {category === "all" ? "All" : categoryLabels[category]}
              </button>
            );
          })}
        </div>

        <label className="relative flex w-full items-center sm:w-72">
          <span className="sr-only">Search services</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute left-4 text-white/40"
          >
            <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M18 18L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search services"
            className="w-full rounded-full border border-white/10 bg-white/[0.02] py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-white/40 outline-none transition-colors duration-200 focus:border-white/30"
          />
        </label>
      </div>

      {filteredServices.length > 0 ? (
        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {filteredServices.map((service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 py-20 text-center">
          <p className="text-lg font-medium text-white">No services found</p>
          <p className="text-sm text-white/50">Try a different category or search term.</p>
        </div>
      )}
    </div>
  );
}
