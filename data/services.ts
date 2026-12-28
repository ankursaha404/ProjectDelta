import { Service } from "@/types/service";

export const services: Service[] = [
  {
    id: "srv-brand-strategy",
    slug: "brand-strategy",
    title: "Brand Strategy",
    shortDescription: "Positioning, narrative, and voice built on research, not guesswork.",
    description:
      "We define who you are, who you're for, and why it matters. Every strategy engagement starts with research and ends with a decision-making framework your team can use long after we're gone.",
    category: "strategy",
    icon: "compass",
    features: [
      { title: "Positioning", description: "A clear, defensible place in the market." },
      { title: "Messaging framework", description: "Consistent language across every channel." },
      { title: "Naming", description: "Names that hold up under scrutiny." },
    ],
    deliverables: ["Brand strategy document", "Messaging framework", "Positioning statement"],
    processSteps: [
      { title: "Discover", description: "Stakeholder interviews and market analysis." },
      { title: "Define", description: "Positioning and messaging workshops." },
      { title: "Deliver", description: "Documentation your team can act on." },
    ],
    featured: true,
    order: 1,
  },
  {
    id: "srv-market-research",
    slug: "market-research",
    title: "Market Research",
    shortDescription: "Structured insight gathering before a single pixel is designed.",
    description:
      "We interview customers, audit competitors, and map the landscape so every downstream decision is grounded in evidence.",
    category: "strategy",
    icon: "search",
    features: [
      { title: "Competitive audit", description: "A clear-eyed view of the landscape." },
      { title: "Customer interviews", description: "Direct signal from the people who matter." },
      { title: "Opportunity mapping", description: "Where you can credibly win." },
    ],
    deliverables: ["Research report", "Opportunity map"],
    processSteps: [
      { title: "Scope", description: "Define research questions and audience." },
      { title: "Gather", description: "Interviews, surveys, and audits." },
      { title: "Synthesize", description: "Findings translated into decisions." },
    ],
    featured: false,
    order: 2,
  },
  {
    id: "srv-identity-design",
    slug: "identity-design",
    title: "Identity Design",
    shortDescription: "Visual systems that carry a brand across every surface.",
    description:
      "Logo, type, color, and imagery, built as a coherent system rather than a set of disconnected assets.",
    category: "design",
    icon: "pen-tool",
    features: [
      { title: "Logo & mark", description: "A distinct, ownable identity." },
      { title: "Visual system", description: "Type, color, and imagery guidelines." },
      { title: "Brand guidelines", description: "Documentation for consistent use." },
    ],
    deliverables: ["Logo suite", "Brand guidelines", "Asset library"],
    processSteps: [
      { title: "Explore", description: "Concept directions grounded in strategy." },
      { title: "Refine", description: "Iterate toward a final system." },
      { title: "Systemize", description: "Guidelines and usable assets." },
    ],
    featured: true,
    order: 3,
  },
  {
    id: "srv-product-design",
    slug: "product-design",
    title: "Product Design",
    shortDescription: "Interfaces designed around how people actually work.",
    description:
      "We design product experiences end to end: information architecture, interaction design, and the interface details that make software feel considered.",
    category: "design",
    icon: "layers",
    features: [
      { title: "UX architecture", description: "Structure that matches user goals." },
      { title: "Interface design", description: "Detailed, production-ready screens." },
      { title: "Prototyping", description: "Testable before it's built." },
    ],
    deliverables: ["UX flows", "High-fidelity UI", "Interactive prototype"],
    processSteps: [
      { title: "Map", description: "User flows and information architecture." },
      { title: "Design", description: "Interface design at high fidelity." },
      { title: "Validate", description: "Prototype and test with real users." },
    ],
    featured: true,
    order: 4,
  },
  {
    id: "srv-web-development",
    slug: "web-development",
    title: "Web Development",
    shortDescription: "Fast, accessible, and built on a modern stack.",
    description:
      "We build the sites and products we design, using a modern, maintainable stack so performance and accessibility are never an afterthought.",
    category: "development",
    icon: "code",
    features: [
      { title: "Frontend engineering", description: "Modern, maintainable code." },
      { title: "Performance", description: "Fast by default, not by patch." },
      { title: "Accessibility", description: "Built for every user." },
    ],
    deliverables: ["Production codebase", "Deployment pipeline"],
    processSteps: [
      { title: "Architect", description: "Technical planning and setup." },
      { title: "Build", description: "Iterative development with review." },
      { title: "Ship", description: "Launch, monitor, and hand off." },
    ],
    featured: true,
    order: 5,
  },
  {
    id: "srv-design-systems",
    slug: "design-systems",
    title: "Design Systems",
    shortDescription: "Reusable foundations that keep teams moving fast.",
    description:
      "Component libraries and documentation that let design and engineering ship consistent work without starting from scratch each time.",
    category: "development",
    icon: "layers",
    features: [
      { title: "Component library", description: "Reusable, documented components." },
      { title: "Design tokens", description: "A single source of truth for style." },
      { title: "Documentation", description: "Clear usage guidance for teams." },
    ],
    deliverables: ["Component library", "Token documentation"],
    processSteps: [
      { title: "Audit", description: "Inventory existing patterns." },
      { title: "Build", description: "Tokens and components." },
      { title: "Document", description: "Guidance for adoption." },
    ],
    featured: false,
    order: 6,
  },

  {
    id: "srv-digital-marketing",
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortDescription: "Campaigns and content that turn attention into measurable growth.",
    description:
      "We help businesses reach the right audience through practical digital campaigns, search visibility, content, and performance measurement.",
    category: "growth",
    icon: "trending-up",
    features: [
      { title: "Campaign planning", description: "Clear goals, audience, and channel strategy." },
      { title: "Search visibility", description: "Technical and on-page foundations for discovery." },
      { title: "Performance reporting", description: "Understand results and improve what works." },
    ],
    deliverables: ["Campaign plan", "Content and channel recommendations", "Performance report"],
    processSteps: [
      { title: "Audit", description: "Review your audience, channels, and current performance." },
      { title: "Launch", description: "Build and run focused campaigns." },
      { title: "Optimize", description: "Measure outcomes and refine the approach." },
    ],
    featured: true,
    order: 7,
  },
];
