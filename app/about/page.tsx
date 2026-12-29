import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { Story } from "@/components/about/Story";
import { MissionVision } from "@/components/about/MissionVision";
import { CoreValues } from "@/components/about/CoreValues";
import { TeamSection } from "@/components/about/TeamSection";

export const metadata = buildMetadata({
  title: "Studio",
  description: "Learn about ProjectDelta, our approach, and how we build digital products.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-white/10 py-20 sm:py-28">
        <Container>
          <SectionTitle as="h1"
            eyebrow="About ProjectDelta"
            title="A software team focused on building useful digital experiences."
            description="We bring web development, UI/UX design, branding, and digital marketing together to help businesses grow."
          />
        </Container>
      </section>

      {/* Decorative brand artwork */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/cover-horizon.svg" alt="" className="reveal-img h-[40svh] w-full object-cover sm:h-[60svh]" />
      <Story />
      <MissionVision />
      <CoreValues />
      <TeamSection />
    </>
  );
}
