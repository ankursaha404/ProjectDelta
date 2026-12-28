import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { ServiceFilter } from "@/components/services/ServiceFilter";
import { getPublicServices } from "@/lib/public-content";

export const metadata = buildMetadata({
  title: "Services",
  description: "Strategy, design, and development services for ambitious companies.",
  path: "/services",
});
export const revalidate = 30;

export default async function ServicesPage() {
  const services = await getPublicServices();
  return (
    <>
      <section className="border-b border-white/10 py-20 sm:py-28">
        <Container>
          <SectionTitle as="h1" eyebrow="Services" title="What we do" description="Strategy, design, and engineering, delivered as one connected process rather than disconnected hand-offs." />
        </Container>
      </section>
      <section className="py-16 sm:py-20">
        <Container>
          {services.length ? <ServiceFilter services={services} /> : <p className="text-sm text-white/50">No published services yet.</p>}
        </Container>
      </section>
    </>
  );
}
