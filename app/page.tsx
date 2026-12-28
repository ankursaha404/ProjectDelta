import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { Hero } from "@/components/home/Hero";
import { TechStackStrip } from "@/components/home/TechStackStrip";
import { ValueProps } from "@/components/home/ValueProps";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { StatsCounter } from "@/components/home/StatsCounter";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { CTABanner } from "@/components/home/CTABanner";
import { getHomeHeroContent } from "@/lib/public-content";

export const revalidate = 30;

export const metadata: Metadata = buildMetadata({ path: "/" });

export default async function HomePage() {
  const heroContent = await getHomeHeroContent();
  return (
    <>
      <Hero content={heroContent} />
      <TechStackStrip />
      <ValueProps />
      <ServicesGrid />
      <ProcessTimeline />
      <FeaturedProjects />
      <StatsCounter />
      <Testimonials />
      <FAQ />
      <CTABanner />
    </>
  );
}
