import { Project } from "@/types/project";
import type { Service } from "@/types/service";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";

interface ResultSectionProps {
  project: Project;
  services: Service[];
}

/**
 * Summarizes what the engagement delivered. Built entirely from real,
 * existing data — the services involved and their documented deliverables
 * — rather than invented metrics or quotes.
 */
export function ResultSection({ project, services }: ResultSectionProps) {
  const involvedServices = services.filter((service) => project.serviceIds.includes(service.id));

  return (
    <section className="border-t border-white/10 py-16 sm:py-20">
      <Container size="narrow">
        <SectionTitle eyebrow="The Result" title="What shipped" />

        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {involvedServices.map((service) => (
            <div key={service.id} className="flex flex-col gap-3">
              <h3 className="text-sm font-medium uppercase tracking-[0.1em] text-white/40">
                {service.title}
              </h3>
              <ul className="flex flex-col gap-2">
                {service.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex items-start gap-2 text-sm text-white/70">
                    <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                    {deliverable}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/40"
          >
            See it live
            <span aria-hidden="true">&rarr;</span>
          </a>
        ) : null}
      </Container>
    </section>
  );
}
