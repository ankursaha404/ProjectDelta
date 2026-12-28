import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";

interface CoreValue {
  title: string;
  description: string;
}

const values: CoreValue[] = [
  {
    title: "Evidence over opinion",
    description: "Every strategic and design decision traces back to research, not internal taste.",
  },
  {
    title: "One team, one process",
    description: "Strategy, design, and engineering sit in the same room from kickoff to launch.",
  },
  {
    title: "Systems, not one-offs",
    description: "We build reusable frameworks and components so the work outlasts the engagement.",
  },
  {
    title: "Say the hard thing early",
    description: "Direct feedback, delivered early, is cheaper than a polished deliverable that misses.",
  },
];

export function CoreValues() {
  return (
    <section className="border-b border-white/10 py-20 sm:py-28">
      <Container>
        <SectionTitle eyebrow="How we operate" title="Core values" className="mb-12" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8"
            >
              <span className="text-sm font-medium text-white/40">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-lg font-medium tracking-tight text-white sm:text-xl">{value.title}</h3>
              <p className="text-sm text-white/60 sm:text-base">{value.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
