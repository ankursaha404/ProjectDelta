import Link from "next/link";
import { Service } from "@/types/service";
import { Container } from "@/components/shared/Container";
import { ServiceIcon, categoryLabels } from "@/components/services/ServiceCard";

interface ServiceHeroProps {
  service: Service;
}

export function ServiceHero({ service }: ServiceHeroProps) {
  return (
    <section className="border-b border-white/10 py-20 sm:py-28">
      <Container size="narrow">
        <Link
          href="/services"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-white/50 transition-colors hover:text-white"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M13 7H1M1 7L6 2M1 7L6 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          All services
        </Link>

        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 text-white">
              <ServiceIcon name={service.icon} className="h-6 w-6" />
            </span>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">
              {categoryLabels[service.category]}
            </span>
          </div>

          <h1 className="text-4xl font-medium tracking-tight text-white sm:text-5xl md:text-6xl">
            {service.title}
          </h1>

          <p className="max-w-2xl text-base text-white/60 sm:text-lg">{service.description}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              Start a project
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white"
            >
              See our work
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
