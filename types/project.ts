export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  summary: string;
  description: string;
  category: ProjectCategory;
  serviceIds: string[];
  year: number;
  coverImage: ProjectImage;
  gallery: ProjectImage[];
  tags: string[];
  featured: boolean;
  liveUrl?: string;
  order: number;
}

export type ProjectCategory =
  | "branding"
  | "web"
  | "product"
  | "campaign";
