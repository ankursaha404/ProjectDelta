import { Container } from "@/components/shared/Container";

export function MissionVision() {
  return (
    <section className="border-b border-white/10 py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-8 sm:p-10">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">Mission</span>
            <p className="text-2xl font-medium tracking-tight text-white sm:text-3xl">
              Give ambitious teams a single, senior partner for strategy, design, and engineering.
            </p>
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-8 sm:p-10">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">Vision</span>
            <p className="text-2xl font-medium tracking-tight text-white sm:text-3xl">
              A studio model where brand and product are never designed in isolation from one another.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
