import { Server } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { ButtonLink } from "@/components/ui/Button";
import { services } from "@/content/services";

/**
 * Homepage services overview. Shows the main service categories plus IT
 * Resource Outsourcing, which links to its dedicated page.
 */
const homepageServices = [
  "web-development",
  "app-development",
  "ecommerce-development",
  "ai-development-automation",
  "digital-marketing",
  "digital-branding",
  "ux-ui-design",
];

export function ServicesGrid() {
  const cards = homepageServices
    .map((slug) => services.find((s) => s.slug === slug))
    .filter(Boolean);

  return (
    <Section id="services" tone="darker">
      <SectionHeading
        eyebrow="Our Services"
        title="Our Digital Solutions"
        subtitle="From websites and applications to AI automation and digital growth strategies, ClicknHub provides complete technology solutions designed for modern businesses."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((service) =>
          service ? (
            <ServiceCard
              key={service.slug}
              title={service.shortTitle}
              description={service.excerpt}
              href={`/services/${service.slug}`}
              icon={service.icon}
            />
          ) : null,
        )}

        {/* IT Outsourcing highlight card */}
        <ServiceCard
          title="IT Resource Outsourcing"
          description="Access skilled developers, designers, AI engineers and cloud specialists without the cost of traditional hiring."
          href="/it-outsourcing"
          icon={Server}
        />
      </div>

      <div className="mt-12 text-center">
        <ButtonLink href="/services" variant="outline" size="md">
          View All Services
        </ButtonLink>
      </div>
    </Section>
  );
}
