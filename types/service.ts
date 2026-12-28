export interface ServiceFeature {
  title: string;
  description: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  category: ServiceCategory;
  icon: ServiceIconName;
  features: ServiceFeature[];
  deliverables: string[];
  processSteps: { title: string; description: string }[];
  featured: boolean;
  order: number;
}

export type ServiceCategory =
  | "strategy"
  | "design"
  | "development"
  | "growth";

export type ServiceIconName =
  | "compass"
  | "layers"
  | "code"
  | "trending-up"
  | "pen-tool"
  | "search";
