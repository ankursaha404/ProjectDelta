import { ServiceFeature } from "@/types/service";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";

interface ServiceBenefitsProps {
  features: ServiceFeature[];
}

export function ServiceBenefits({ features }: ServiceBenefitsProps) {
  if (features.length === 0) return null;

  return (
    <section className="border-b border-white/10 py-20 sm:py-28">
      <Container>
        <SectionTitle eyebrow="Benefits" title="What you get" className="mb-12" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8"
            >
              <span className="text-sm font-medium text-white/40">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-lg font-medium tracking-tight text-white sm:text-xl">{feature.title}</h3>
              <p className="text-sm text-white/60 sm:text-base">{feature.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
