import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description: `Terms of service for ${siteConfig.name}.`,
  path: "/terms",
});

const lastUpdated = "August 1, 2026";

export default function TermsPage() {
  return (
    <section className="py-20 sm:py-28">
      <Container size="narrow">
        <SectionTitle as="h1" eyebrow="Legal" title="Terms of Service" description={`Last updated ${lastUpdated}`} />

        <div className="mt-12 flex flex-col gap-10 text-sm text-white/60 sm:text-base">
          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-medium text-white">1. Agreement to terms</h2>
            <p>
              By accessing this website or engaging {siteConfig.legalName} for services, you agree to
              be bound by these terms. If you do not agree, please do not use this site.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-medium text-white">2. Services</h2>
            <p>
              Any services described on this site, including strategy, design, and development
              engagements, are subject to a separate written agreement or statement of work between
              {" "}{siteConfig.legalName} and the client, which will govern scope, timeline, and fees.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-medium text-white">3. Intellectual property</h2>
            <p>
              All content on this website, including text, graphics, and code, is the property of
              {" "}{siteConfig.legalName} unless otherwise noted, and may not be reproduced without
              permission.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-medium text-white">4. Form submissions</h2>
            <p>
              By submitting a form on this site, you confirm that the information provided is
              accurate and that you have the authority to share it with us for the purpose of
              responding to your inquiry.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-medium text-white">5. Limitation of liability</h2>
            <p>
              This website and its content are provided on an &quot;as is&quot; basis without
              warranties of any kind. {siteConfig.legalName} is not liable for any damages arising
              from your use of this site.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-medium text-white">6. Changes to these terms</h2>
            <p>
              We may update these terms from time to time. Continued use of the site after changes
              are posted constitutes acceptance of the revised terms.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-medium text-white">7. Contact</h2>
            <p>
              Questions about these terms can be sent to{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-white hover:text-white/70">
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
