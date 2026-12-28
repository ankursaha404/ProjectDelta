import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";

interface ProcessStep {
  title: string;
  description: string;
}

interface ServiceIncludedProps {
  deliverables: string[];
  processSteps: ProcessStep[];
}

export function ServiceIncluded({ deliverables, processSteps }: ServiceIncludedProps) {
  return (
    <section className="border-b border-white/10 py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <SectionTitle eyebrow="Deliverables" title="What's included" />
            <ul className="flex flex-col gap-4">
              {deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/70 sm:text-base">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-white"
                  >
                    <circle cx="9" cy="9" r="8.25" stroke="currentColor" strokeWidth="1.2" />
                    <path d="M5.5 9.2L7.8 11.5L12.5 6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-8">
            <SectionTitle eyebrow="Process" title="How we work" />
            <ol className="flex flex-col gap-6">
              {processSteps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-sm font-medium text-white/70">
                    {index + 1}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h4 className="text-base font-medium text-white">{step.title}</h4>
                    <p className="text-sm text-white/60">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
