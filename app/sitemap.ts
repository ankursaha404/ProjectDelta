import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getPublicPosts, getPublicProjects, getPublicServices } from "@/lib/public-content";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, projects, posts] = await Promise.all([getPublicServices(), getPublicProjects(), getPublicPosts()]);
  const paths = [
    "/", "/services", "/projects", "/about", "/blog", "/contact", "/quote", "/privacy", "/terms",
    ...services.map((s) => `/services/${s.slug}`),
    ...projects.map((p) => `/projects/${p.slug}`),
    ...posts.map((p) => `/blog/${p.slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, siteConfig.url).toString() }));
}
