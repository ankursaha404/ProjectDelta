import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";

export function Story() {
  return (
    <section className="border-b border-white/10 py-20 sm:py-28">
      <Container size="narrow">
        <SectionTitle eyebrow="Our story" title="Built around one process, not a portfolio of disciplines." />

        <div className="mt-10 flex flex-col gap-6 text-base text-white/60 sm:text-lg">
          <p>
            ProjectDelta helps businesses turn ideas into reliable digital products. We connect strategy,
            user experience, software engineering, and digital growth into one practical process.
          </p>
          <p>
            From a new website to a product interface or a stronger digital presence, we focus on clear
            communication, thoughtful design, and maintainable implementation.
          </p>
          <p>
            Our goal is simple: build digital experiences that solve real problems and create lasting value.
          </p>
        </div>
      </Container>
    </section>
  );
}
