import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { getPublicServices } from "@/lib/public-content";

export const metadata = buildMetadata({
  title: "Request a Quote",
  description: "Tell us about your project and get a proposal from the ProjectDelta team.",
  path: "/quote",
});

export const revalidate = 30;

export default async function QuotePage() {
  const services = await getPublicServices();
  return (
    <section className="py-20 sm:py-28">
      <Container size="narrow">
        <SectionTitle as="h1"
          eyebrow="Get a quote"
          title="Request a proposal."
          description="Share a few details about the project and the service you need, and we'll follow up with next steps."
        />

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-10">
          <QuoteForm services={services.map(({ id, slug, title }) => ({ id, slug, title }))} />
        </div>
      </Container>
    </section>
  );
}
