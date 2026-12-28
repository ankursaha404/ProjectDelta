import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.name}.`,
  path: "/privacy",
});

const lastUpdated = "August 1, 2026";

export default function PrivacyPage() {
  return (
    <section className="py-20 sm:py-28">
      <Container size="narrow">
        <SectionTitle as="h1" eyebrow="Legal" title="Privacy Policy" description={`Last updated ${lastUpdated}`} />

        <div className="mt-12 flex flex-col gap-10 text-sm text-white/60 sm:text-base">
          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-medium text-white">1. Information we collect</h2>
            <p>
              When you submit a form on this site, such as the contact or quote request forms, we
              collect the information you provide directly, which may include your name, email
              address, company name, and project details. We also collect standard technical data
              (such as browser type and pages visited) through normal server logging.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-medium text-white">2. How we use information</h2>
            <p>
              We use the information you submit to respond to inquiries, prepare proposals, and
              deliver the services you request. We do not sell your personal information to third
              parties.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-medium text-white">3. Data retention</h2>
            <p>
              We retain form submissions for as long as needed to respond to your inquiry and
              maintain business records, after which they are deleted or anonymized.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-medium text-white">4. Third-party services</h2>
            <p>
              We may use third-party providers, such as email delivery services, to process and
              respond to form submissions on our behalf. These providers are only given the
              information necessary to perform their function.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-medium text-white">5. Your rights</h2>
            <p>
              You may request access to, correction of, or deletion of your personal information at
              any time by contacting us at{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-white hover:text-white/70">
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-medium text-white">6. Contact</h2>
            <p>
              Questions about this policy can be sent to{" "}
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
