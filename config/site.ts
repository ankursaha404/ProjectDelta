export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface MegaMenuColumn {
  heading: string;
  links: NavLink[];
}

export interface NavItem {
  label: string;
  href: string;
  megaMenu?: {
    columns: MegaMenuColumn[];
    featured?: {
      label: string;
      href: string;
      description: string;
    };
  };
}

export interface SocialLink {
  platform: "linkedin" | "twitter" | "instagram" | "dribbble" | "github";
  label: string;
  url: string;
}

export const siteConfig = {
  name: "ProjectDelta",
  legalName: "ProjectDelta",
  tagline: "Building Digital Excellence",
  description:
    "ProjectDelta is a software development company building digital experiences through web development, UI/UX design, branding, and digital marketing.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ogImage: "/opengraph-image",
  locale: "en_US",
  themeColor: "#000000",
  // Set to false to hide the homepage figures. Publish them only if they are accurate.
  showStats: true as boolean,
  contact: {
    email: "project.delta@gmail.com",
    phone: "01540110372",
    address: "Bangladesh",
  },
  socials: [] as SocialLink[],
  nav: [
    {
      label: "Services",
      href: "/services",
      megaMenu: {
        columns: [
          {
            heading: "Strategy",
            links: [
              { label: "Brand Strategy", href: "/services/brand-strategy", description: "Positioning and narrative" },
              { label: "Market Research", href: "/services/market-research", description: "Insight before execution" },
              { label: "Digital Marketing", href: "/services/digital-marketing", description: "Reach and grow your audience" },
            ],
          },
          {
            heading: "Design",
            links: [
              { label: "Identity Design", href: "/services/identity-design", description: "Visual systems" },
              { label: "Product Design", href: "/services/product-design", description: "Interfaces that work" },
            ],
          },
          {
            heading: "Development",
            links: [
              { label: "Web Development", href: "/services/web-development", description: "Built to scale" },
              { label: "Design Systems", href: "/services/design-systems", description: "Reusable foundations" },
            ],
          },
        ],
        featured: {
          label: "All Services",
          href: "/services",
          description: "See the full range of what we do.",
        },
      },
    },
    {
      label: "Work",
      href: "/projects",
    },
    {
      label: "About",
      href: "/about",
    },
    {
      label: "Blog",
      href: "/blog",
    },
    {
      label: "Contact",
      href: "/contact",
    },
  ] satisfies NavItem[] as NavItem[],
  footerNav: [
    {
      heading: "Explore",
      links: [
        { label: "Services", href: "/services" },
        { label: "Work", href: "/projects" },
        { label: "About", href: "/about" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
      ],
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
