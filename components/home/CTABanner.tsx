import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";

export function CTABanner() {
  return (
    <SectionWrapper id="start-a-project" divider="top" spacing="loose" className="!bg-maroon !bg-none">
      <Container>
        <div className="flex flex-col items-center gap-10 text-center">
          <h2 className="max-w-4xl text-4xl font-medium leading-tight text-white sm:text-6xl lg:text-7xl">
            Have a project in mind? Let&apos;s build it together.
          </h2>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="flex items-center justify-center rounded-full !bg-white px-8 py-4 text-sm font-medium !text-black"
            >
              Start a project
            </Link>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              {siteConfig.contact.email}
            </a>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
