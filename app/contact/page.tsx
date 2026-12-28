import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = buildMetadata({
  title: "Contact",
  description: "Get in touch with the ProjectDelta team.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="flex flex-col gap-8">
            <SectionTitle as="h1"
              eyebrow="Contact"
              title="Tell us what you're working on."
              description="Whether it's a full engagement or a quick question, the fastest way to reach us is the form. We reply within one business day."
            />

            <div className="flex flex-col gap-4 border-t border-white/10 pt-8">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium uppercase tracking-[0.15em] text-white/40">Email</span>
                <a href={`mailto:${siteConfig.contact.email}`} className="text-sm text-white hover:text-white/70">
                  {siteConfig.contact.email}
                </a>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium uppercase tracking-[0.15em] text-white/40">Phone</span>
                <a href={`tel:${siteConfig.contact.phone}`} className="text-sm text-white hover:text-white/70">
                  {siteConfig.contact.phone}
                </a>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium uppercase tracking-[0.15em] text-white/40">Studio</span>
                <span className="text-sm text-white/70">{siteConfig.contact.address}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-10">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
