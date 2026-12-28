import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ServiceBenefits } from "@/components/services/ServiceBenefits";
import { ServiceIncluded } from "@/components/services/ServiceIncluded";
import { RelatedProjects } from "@/components/services/RelatedProjects";
import { getPublicService, getPublicProjects } from "@/lib/public-content";

export const revalidate = 30;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getPublicService(slug);
  if (!service) return buildMetadata({ title: "Service not found", noIndex: true });
  return buildMetadata({ title: service.title, description: service.shortDescription, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [service, projects] = await Promise.all([getPublicService(slug), getPublicProjects()]);
  if (!service) notFound();
  return (
    <>
      <ServiceHero service={service} />
      <ServiceBenefits features={service.features} />
      <ServiceIncluded deliverables={service.deliverables} processSteps={service.processSteps} />
      <RelatedProjects serviceId={service.id} projects={projects} />
    </>
  );
}
