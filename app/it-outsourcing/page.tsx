import type { Metadata } from "next";
import { ArrowRight, Users2, MapPin } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { TechVisual } from "@/components/ui/TechVisual";
import { ConsultationButton } from "@/components/ui/ConsultationButton";
import { Accordion } from "@/components/ui/Accordion";
import { ProcessTimeline } from "@/components/sections/shared/ProcessTimeline";
import { CTASection } from "@/components/sections/shared/CTASection";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqSchema, serviceSchema } from "@/lib/schema";
import {
  outsourcingReasons,
  outsourcingServices,
  outsourcingProcess,
  outsourcingFaqs,
} from "@/content/outsourcing";

export const metadata: Metadata = buildMetadata({
  title: "IT Resource Outsourcing & Staff Augmentation",
  description:
    "Access skilled developers, designers, AI engineers, cloud and DevOps specialists without the cost and complexity of traditional hiring. Global delivery from the USA, Ghana and Pakistan.",
  path: "/it-outsourcing",
  keywords: [
    "IT outsourcing",
    "staff augmentation",
    "dedicated development team",
    "hire developers",
    "IT resource outsourcing",
    "remote tech talent",
  ],
});

export default function ITOutsourcingPage() {
  return (
    <>
      <JsonLd data={serviceSchema("IT Resource Outsourcing", metadata.description as string, "/it-outsourcing")} />

      {/* Hero */}
      <Section tone="dark" className="pt-32 md:pt-40">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="glow left-1/4 top-20 h-72 w-72 bg-brand-blue/20" />
        <div className="relative grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "IT Outsourcing", path: "/it-outsourcing" }]} />
            <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              The Right Tech Talent Without The Hiring Headache
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Access skilled technology professionals without the cost and
              complexity of traditional hiring. Scale your team with experienced
              developers, designers, AI specialists and cloud experts, ready when
              you need them.
            </p>
            <div className="mt-9">
              <ConsultationButton size="lg">
                Get a Free Consultation
                <ArrowRight className="size-4" />
              </ConsultationButton>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <TechVisual icon={Users2} label="Global tech talent" className="mx-auto max-w-md" />
          </Reveal>
        </div>
      </Section>

      {/* Introduction */}
      <Section tone="light">
        <div className="mx-auto max-w-3xl">
          <SectionHeading tone="light" align="left" eyebrow="Why Outsourcing" title="Skilled Professionals, Ready When You Are" />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-surface/70">
            <p>
              Finding skilled technology professionals can be time-consuming and
              expensive. Long recruitment cycles slow your projects down and
              in-house hiring carries significant overhead.
            </p>
            <p>
              ClicknHub provides businesses with access to experienced developers,
              designers, AI specialists, cloud professionals and digital experts
              who can support your projects quickly and efficiently. With teams
              across the USA, Ghana and Pakistan, we deliver globally and flexibly.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {["USA", "Ghana", "Pakistan", "Global Delivery"].map((loc) => (
              <span key={loc} className="inline-flex items-center gap-1.5 rounded-full border border-surface/15 bg-surface/5 px-4 py-2 text-sm font-medium text-surface/80">
                <MapPin className="size-4 text-brand-blue-deep" />
                {loc}
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* Why outsource with ClicknHub */}
      <Section tone="darker">
        <SectionHeading
          eyebrow="The Advantage"
          title="Why Outsource With ClicknHub"
          subtitle="A smarter way to build and scale your technology team."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {outsourcingReasons.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 0.06}>
              <div className="glass h-full rounded-2xl p-6">
                <div className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold text-gradient">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mb-2 text-base font-semibold text-white">{reason.title}</h3>
                <p className="text-sm leading-relaxed text-white/60">{reason.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Outsourcing services */}
      <Section tone="dark">
        <SectionHeading
          eyebrow="Roles We Provide"
          title="Outsourcing Services"
          subtitle="Access specialists across every area of modern technology, matched to your project needs."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {outsourcingServices.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 0.05}>
              <div className="glass group flex h-full flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40">
                <h3 className="text-base font-semibold text-white">{service.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-white/55">{service.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-brand-blue">
                  Learn More
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* How we work */}
      <Section tone="darker">
        <SectionHeading
          eyebrow="How We Work"
          title="A Simple Path To The Right Team"
          subtitle="From understanding your needs to ongoing management, we make outsourcing straightforward."
        />
        <ProcessTimeline steps={outsourcingProcess} />
      </Section>

      {/* FAQ */}
      <Section tone="light">
        <JsonLd data={faqSchema(outsourcingFaqs)} />
        <SectionHeading tone="light" eyebrow="FAQ" title="Frequently Asked Questions" />
        <div className="mt-12">
          <Accordion items={outsourcingFaqs} tone="light" />
        </div>
      </Section>

      <CTASection
        heading="Ready To Scale Your Team?"
        text="Tell us what you need and we will match you with the right technology professionals."
        primaryLabel="Get a Free Consultation"
        secondaryLabel="Speak to an Expert"
      />
    </>
  );
}
