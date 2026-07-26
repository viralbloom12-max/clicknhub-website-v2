import type { Metadata } from "next";
import { Server } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { ProcessTimeline } from "@/components/sections/shared/ProcessTimeline";
import { CTASection } from "@/components/sections/shared/CTASection";
import { services } from "@/content/services";

export const metadata: Metadata = buildMetadata({
  title: "Digital Solutions & Services",
  description:
    "Explore ClicknHub's full range of digital services: web and app development, e-commerce, AI automation, digital marketing, branding, design and IT outsourcing.",
  path: "/services",
  keywords: [
    "digital services",
    "web development services",
    "ai automation services",
    "digital marketing agency",
    "software development services",
  ],
});

const process = [
  { step: "01", title: "Discovery & Strategy", description: "Understanding your business goals, requirements and challenges." },
  { step: "02", title: "Planning & Design", description: "Creating a clear roadmap and digital solution strategy." },
  { step: "03", title: "Development", description: "Building, testing and launching high-quality solutions." },
  { step: "04", title: "Growth & Support", description: "Continuous improvement, optimization and ongoing support." },
];

export default function ServicesPage() {
  return (
    <>
      <Section tone="dark" className="pt-32 md:pt-40">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="glow left-1/4 top-20 h-72 w-72 bg-brand-blue/20" />
        <div className="relative">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
          <div className="mt-6 max-w-3xl">
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
              Complete Digital Solutions For Modern Businesses
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              From websites and applications to AI automation and digital growth
              strategies, ClicknHub provides everything you need to build,
              launch and scale your digital presence.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="darker">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.slug}
              title={service.shortTitle}
              description={service.excerpt}
              href={`/services/${service.slug}`}
              icon={service.icon}
            />
          ))}
          <ServiceCard
            title="IT Resource Outsourcing"
            description="Access skilled developers, designers, AI engineers and cloud specialists without traditional hiring limitations."
            href="/it-outsourcing"
            icon={Server}
          />
        </div>
      </Section>

      <Section tone="dark">
        <SectionHeading
          eyebrow="Our Process"
          title="How We Work"
          subtitle="A clear, proven process behind every service we deliver."
        />
        <ProcessTimeline steps={process} />
      </Section>

      <CTASection />
    </>
  );
}
