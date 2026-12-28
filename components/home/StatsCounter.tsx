import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";

interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  { id: "projects", value: 40, suffix: "+", label: "Projects delivered" },
  { id: "years", value: 8, suffix: "+", label: "Years in operation" },
  { id: "retention", value: 92, suffix: "%", label: "Client retention" },
  { id: "disciplines", value: 4, suffix: "", label: "Core disciplines" },
];

export function StatsCounter() {
  if (!siteConfig.showStats) return null;

  return (
    <SectionWrapper id="stats" divider="top" spacing="tight">
      <Container>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col gap-2">
              <span className="text-4xl font-medium tracking-tight text-white sm:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="text-sm text-white/50">{stat.label}</span>
            </div>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
