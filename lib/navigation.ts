import { siteConfig, type NavItem } from "@/config/site";
import type { Service, ServiceCategory } from "@/types/service";

const headings: Record<Exclude<ServiceCategory, "growth">, string> = {
  strategy: "Strategy",
  design: "Design",
  development: "Development",
};

/** Builds the Services menu from published records so it never links to a missing page. */
export function buildNav(services: Service[]): NavItem[] {
  return siteConfig.nav.map((item) => {
    if (!item.megaMenu) return item;
    const columns = (Object.keys(headings) as (keyof typeof headings)[])
      .map((key) => ({
        heading: headings[key],
        links: services
          // "growth" services sit under Strategy, matching the original menu.
          .filter((s) => s.category === key || (key === "strategy" && s.category === "growth"))
          .map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
      }))
      .filter((column) => column.links.length > 0);
    return { ...item, megaMenu: { ...item.megaMenu, columns } };
  });
}
