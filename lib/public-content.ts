import { safeHref, safeImageSrc } from "@/lib/helpers";
import { services as fallbackServices } from "@/data/services";
import type { Project, ProjectCategory } from "@/types/project";
import type { Service, ServiceCategory, ServiceIconName } from "@/types/service";

// Database rows are untrusted JSON; every field is coerced before use.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type DbRow = Record<string, any>;

async function publicRows<T>(table: string, select: string, query: string): Promise<T[] | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;

  try {
    const response = await fetch(
      `${url.replace(/\/$/, "")}/rest/v1/${table}?select=${select}&${query}`,
      {
        headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
        next: { revalidate: 30 },
      },
    );
    if (!response.ok) {
      // Keep the static fallback, but expose the actual Supabase failure in the server log.
      const details = await response.text().catch(() => "Unable to read Supabase error response");
      console.error(`[ProjectDelta CMS] Public ${table} query failed (${response.status}): ${details}`);
      return null;
    }
    return (await response.json()) as T[];
  } catch {
    return null;
  }
}

function safeArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? value as T[] : [];
}

function projectFromDb(row: DbRow): Project {
  const category = (["branding", "web", "product", "campaign"].includes(row.category)
    ? row.category
    : "web") as ProjectCategory;
  const cover = safeImageSrc(row.cover_image) ?? safeImageSrc(row.image_url) ?? "/project-placeholder.svg";
  const year = Number(row.year) || (row.created_at ? new Date(row.created_at).getFullYear() : 0);

  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title ?? "Untitled project"),
    client: String(row.client ?? ""),
    summary: String(row.summary ?? row.description ?? ""),
    description: String(row.description ?? row.summary ?? ""),
    category,
    serviceIds: safeArray<string>(row.service_ids),
    year,
    coverImage: { src: cover, alt: String(row.cover_image_alt ?? row.title ?? "Project image"), width: 1600, height: 1000 },
    gallery: safeArray<{src:string;alt?:string;width?:number;height?:number}>(row.gallery).filter((item) => safeImageSrc(item?.src)).map((item) => ({
      src: item.src, alt: item.alt ?? String(row.title ?? "Project image"), width: item.width ?? 1600, height: item.height ?? 1000,
    })),
    tags: safeArray<string>(row.tags),
    featured: Boolean(row.featured),
    liveUrl: safeHref(row.live_url),
    order: Number(row.order_index ?? 0),
  };
}

function serviceFromDb(row: DbRow): Service {
  const icons: ServiceIconName[] = ["compass", "layers", "code", "trending-up", "pen-tool", "search"];
  const categories: ServiceCategory[] = ["strategy", "design", "development", "growth"];
  const icon = icons.includes(row.icon) ? row.icon as ServiceIconName : "code";
  const category = categories.includes(row.category) ? row.category as ServiceCategory
    : icon === "compass" || icon === "search" ? "strategy"
    : icon === "pen-tool" || icon === "layers" ? "design"
    : icon === "trending-up" ? "growth" : "development";

  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title ?? "Untitled service"),
    shortDescription: String(row.short_description ?? ""),
    description: String(row.description ?? row.short_description ?? ""),
    category,
    icon,
    features: safeArray<{title:string;description:string}>(row.features),
    deliverables: safeArray<string>(row.deliverables),
    processSteps: safeArray<{title:string;description:string}>(row.process_steps),
    featured: Boolean(row.featured),
    order: Number(row.order_index ?? 0),
  };
}

export async function getPublicProjects(): Promise<Project[]> {
  const rows = await publicRows<DbRow>("projects", "id,title,slug,summary,description,category,cover_image,image_url,live_url,featured,client,year,tags,service_ids,gallery,order_index,created_at", "status=eq.published&order=order_index.asc,created_at.desc");
  // No static fallback: sample case studies must never appear as real work.
  return (rows ?? []).filter((row) => row.slug).map(projectFromDb);
}

export async function getPublicProject(slug: string): Promise<Project | null> {
  const projects = await getPublicProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}

export async function getPublicServices(): Promise<Service[]> {
  const rows = await publicRows<DbRow>("services", "id,title,slug,short_description,description,icon,status,category,features,deliverables,process_steps,featured,order_index", "status=eq.published&order=order_index.asc,created_at.asc");
  return rows === null ? fallbackServices : rows.filter((row) => row.slug).map(serviceFromDb);
}

export async function getPublicService(slug: string): Promise<Service | null> {
  const services = await getPublicServices();
  return services.find((service) => service.slug === slug) ?? null;
}

export interface PublicTestimonial {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  rating: number | null;
}

export async function getPublicTestimonials(): Promise<PublicTestimonial[]> {
  const rows = await publicRows<DbRow>("testimonials", "id,client_name,client_role,content,rating", "published=eq.true&order=created_at.desc");
  return (rows ?? []).map((row) => ({
    id: String(row.id),
    quote: String(row.content ?? ""),
    authorName: String(row.client_name ?? ""),
    authorRole: String(row.client_role ?? ""),
    rating: Number.isInteger(row.rating) && row.rating >= 1 && row.rating <= 5 ? row.rating : null,
  }));
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content?: string | null;
  cover_image: string | null;
  published_at: string | null;
  created_at: string | null;
}

export async function getPublicPosts(): Promise<BlogPost[]> {
  const rows = await publicRows<BlogPost>("blog_posts", "id,title,slug,excerpt,cover_image,published_at,created_at", "status=eq.published&order=published_at.desc.nullslast,created_at.desc");
  return rows ?? [];
}

export async function getPublicPost(slug: string): Promise<BlogPost | null> {
  const rows = await publicRows<BlogPost>("blog_posts", "id,title,slug,excerpt,content,cover_image,published_at,created_at", `status=eq.published&slug=eq.${encodeURIComponent(slug)}&limit=1`);
  return rows?.[0] ?? null;
}

export interface HomeHeroContent {
  eyebrow?: string;
  title?: string;
  description?: string;
  primary_label?: string;
  primary_href?: string;
  secondary_label?: string;
  secondary_href?: string;
}

export async function getHomeHeroContent(): Promise<HomeHeroContent> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return {};
  try {
    const response = await fetch(
      `${url.replace(/\/$/, "")}/rest/v1/site_content?select=content_value&content_key=eq.home_hero&limit=1`,
      { headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` }, next: { revalidate: 30 } },
    );
    if (!response.ok) return {};
    const rows = await response.json();
    return rows[0]?.content_value && typeof rows[0].content_value === "object"
      ? rows[0].content_value as HomeHeroContent
      : {};
  } catch {
    return {};
  }
}
