import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "prj-monoline",
    slug: "monoline",
    title: "Monoline",
    client: "Monoline",
    summary: "A complete identity and web platform for a minimal furniture brand.",
    description:
      "Monoline came to us with a strong point of view and no visual language to match it. We built a brand identity and e-commerce platform around restraint: one typeface, one grid, near-infinite variation within it.",
    category: "branding",
    serviceIds: ["srv-brand-strategy", "srv-identity-design", "srv-web-development"],
    year: 2025,
    coverImage: {
      src: "/projects/monoline/cover.jpg",
      alt: "Monoline brand identity cover",
      width: 1600,
      height: 1000,
    },
    gallery: [
      { src: "/projects/monoline/01.jpg", alt: "Monoline logo system", width: 1600, height: 1000 },
      { src: "/projects/monoline/02.jpg", alt: "Monoline packaging", width: 1600, height: 1000 },
    ],
    tags: ["Branding", "Web Development", "E-commerce"],
    featured: true,
    order: 1,
  },
  {
    id: "prj-fielddesk",
    slug: "fielddesk",
    title: "Fielddesk",
    client: "Fielddesk",
    summary: "Product design and design system for a field service management platform.",
    description:
      "Fielddesk needed an interface that worked as well on a cracked tablet in a truck as it did in an office. We rebuilt their core product flows and shipped a design system to keep future work consistent.",
    category: "product",
    serviceIds: ["srv-product-design", "srv-design-systems", "srv-web-development"],
    year: 2025,
    coverImage: {
      src: "/projects/fielddesk/cover.jpg",
      alt: "Fielddesk product design cover",
      width: 1600,
      height: 1000,
    },
    gallery: [
      { src: "/projects/fielddesk/01.jpg", alt: "Fielddesk dashboard UI", width: 1600, height: 1000 },
      { src: "/projects/fielddesk/02.jpg", alt: "Fielddesk mobile flow", width: 1600, height: 1000 },
    ],
    tags: ["Product Design", "Design Systems"],
    featured: true,
    liveUrl: "https://fielddesk.example.com",
    order: 2,
  },
  {
    id: "prj-northbound",
    slug: "northbound",
    title: "Northbound",
    client: "Northbound Capital",
    summary: "Brand strategy and identity for an early-stage venture fund.",
    description:
      "Northbound needed to signal credibility to institutional LPs while staying approachable to first-time founders. We landed on a strategy and identity that does both.",
    category: "branding",
    serviceIds: ["srv-brand-strategy", "srv-market-research", "srv-identity-design"],
    year: 2024,
    coverImage: {
      src: "/projects/northbound/cover.jpg",
      alt: "Northbound Capital brand cover",
      width: 1600,
      height: 1000,
    },
    gallery: [
      { src: "/projects/northbound/01.jpg", alt: "Northbound identity system", width: 1600, height: 1000 },
    ],
    tags: ["Strategy", "Branding"],
    featured: true,
    order: 3,
  },
  {
    id: "prj-arclight",
    slug: "arclight",
    title: "Arclight",
    client: "Arclight Energy",
    summary: "Marketing site and campaign system for a renewable energy company.",
    description:
      "A marketing site and modular campaign system that lets Arclight's small internal team ship new landing pages without waiting on an agency.",
    category: "campaign",
    serviceIds: ["srv-web-development", "srv-design-systems"],
    year: 2024,
    coverImage: {
      src: "/projects/arclight/cover.jpg",
      alt: "Arclight Energy campaign cover",
      width: 1600,
      height: 1000,
    },
    gallery: [
      { src: "/projects/arclight/01.jpg", alt: "Arclight landing page", width: 1600, height: 1000 },
    ],
    tags: ["Web Development", "Campaign"],
    featured: false,
    order: 4,
  },
];
