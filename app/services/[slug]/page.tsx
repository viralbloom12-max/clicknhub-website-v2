import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { serviceSchema } from "@/lib/schema";
import { services, getServiceBySlug } from "@/content/services";
import { ServiceHero } from "@/components/sections/service/ServiceHero";
import {
  ServiceIntro,
  ServiceBenefits,
  ServiceApproach,
  ServiceTechStack,
  ServiceIndustries,
  ServiceFAQ,
} from "@/components/sections/service/ServiceBody";
import { CTASection } from "@/components/sections/shared/CTASection";

type Params = { slug: string };

/** Pre-render every service page at build time (required for static export). */
export function generateStaticParams(): Params[] {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}`,
    keywords: service.seo.keywords,
  });
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={serviceSchema(service.title, service.seo.description, `/services/${service.slug}`)}
      />
      <ServiceHero service={service} />
      <ServiceIntro service={service} />
      <ServiceBenefits service={service} />
      <ServiceApproach service={service} />
      <ServiceTechStack service={service} />
      <ServiceIndustries service={service} />
      <ServiceFAQ service={service} />
      <CTASection
        heading="Ready To Build Something Powerful?"
        primaryLabel="Get a Quote"
        secondaryLabel="Schedule a Call"
      />
    </>
  );
}
