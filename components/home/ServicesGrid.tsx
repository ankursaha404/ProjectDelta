import type { JSX } from "react";
import Link from "next/link";
import { getPublicServices } from "@/lib/public-content";
import type { ServiceIconName } from "@/types/service";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { SectionWrapper } from "@/components/shared/SectionWrapper";

const icons: Record<ServiceIconName, JSX.Element> = {
  compass: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M15 9L13 13L9 15L11 11L15 9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  layers: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3L21 8L12 13L3 8L12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M3 12L12 17L21 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 16L12 21L21 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  code: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8 6L2 12L8 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 6L22 12L16 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 4L11 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  "trending-up": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 17L10 10L14 14L21 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 7H21V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "pen-tool": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 20L9.5 18.5L19 9C19.8 8.2 19.8 6.9 19 6.1L17.9 5C17.1 4.2 15.8 4.2 15 5L5.5 14.5L4 20Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M14 6L18 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  search: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M21 21L16.5 16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
};

/** Renders featured services from published Supabase service records. */
export async function ServicesGrid() {
  const services = await getPublicServices();
  const items = services.filter((service) => service.featured).sort((a, b) => a.order - b.order);

  if (items.length === 0) return null;

  return (
    <SectionWrapper id="services" divider="top">
      <Container className="flex flex-col gap-12">
        <SectionTitle
          eyebrow="What we do"
          title="Services built around outcomes"
          description="From positioning to production — every discipline a modern brand and product needs, under one roof."
        />
        <div className="border-t border-white/15">
          {items.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className="group grid gap-3 border-b border-white/15 py-8 transition-colors hover:bg-maroon/30 md:grid-cols-12 md:items-center md:px-4"
            >
              <span className="text-champagne md:col-span-1">{icons[service.icon] ?? icons.code}</span>
              <h3 className="font-display text-3xl text-white transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl md:col-span-6">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/70 md:col-span-5">{service.shortDescription}</p>
            </Link>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
