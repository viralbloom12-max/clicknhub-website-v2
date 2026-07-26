import { CheckCircle2 } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { ProcessTimeline } from "@/components/sections/shared/ProcessTimeline";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqSchema } from "@/lib/schema";
import { industries as allIndustries } from "@/content/industries";
import type { Service } from "@/content/services";

/** What the service is, why businesses need it, how ClicknHub helps. */
export function ServiceIntro({ service }: { service: Service }) {
  return (
    <Section tone="light">
      <div className="mx-auto max-w-3xl">
        <span className="mb-4 inline-block rounded-full border border-brand-blue-deep/20 bg-brand-blue-deep/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-blue-deep">
          Overview
        </span>
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-surface sm:text-4xl">
          {service.shortTitle} that drives real results
        </h2>
        <div className="mt-6 space-y-4">
          {service.intro.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className="text-base leading-relaxed text-surface/70">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** Key benefit cards. */
export function ServiceBenefits({ service }: { service: Service }) {
  return (
    <Section tone="darker">
      <SectionHeading
        eyebrow="Key Benefits"
        title="Why This Matters For Your Business"
        subtitle="The practical advantages our clients gain when they work with ClicknHub."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {service.benefits.map((benefit, i) => (
          <Reveal key={benefit.title} delay={i * 0.05}>
            <div className="glass h-full rounded-2xl p-6">
              <CheckCircle2 className="mb-4 size-7 text-brand-blue" />
              <h3 className="mb-2 text-base font-semibold text-white">{benefit.title}</h3>
              <p className="text-sm leading-relaxed text-white/60">{benefit.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** Our approach timeline. */
export function ServiceApproach({ service }: { service: Service }) {
  return (
    <Section tone="dark">
      <SectionHeading
        eyebrow="Our Approach"
        title="How We Deliver"
        subtitle="A clear, collaborative process that keeps your project on track from start to launch."
      />
      <ProcessTimeline steps={service.approach} />
    </Section>
  );
}

/** Technology stack chips. */
export function ServiceTechStack({ service }: { service: Service }) {
  return (
    <Section tone="darker">
      <SectionHeading
        eyebrow="Technology"
        title="Tools & Technologies We Use"
        subtitle="We choose the right technology for each project so your solution is reliable, modern and built to last."
      />
      <div className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-3">
        {service.techStack.map((tech, i) => (
          <Reveal key={tech} delay={i * 0.03}>
            <span className="glass inline-block rounded-full px-5 py-2.5 text-sm font-medium text-white/80">
              {tech}
            </span>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** Industries where the service helps. */
export function ServiceIndustries({ service }: { service: Service }) {
  const items = allIndustries.filter((ind) => service.industries.includes(ind.name));
  return (
    <Section tone="dark">
      <SectionHeading
        eyebrow="Industries"
        title="Who We Help"
        subtitle="This service delivers value across a wide range of industries."
      />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((industry, i) => (
          <Reveal key={industry.name} delay={i * 0.05}>
            <div className="glass flex items-center gap-4 rounded-2xl p-5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-brand-blue">
                <industry.icon className="size-5" />
              </div>
              <span className="text-sm font-semibold text-white">{industry.name}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** FAQ accordion with FAQ schema markup. */
export function ServiceFAQ({ service }: { service: Service }) {
  return (
    <Section tone="light">
      <JsonLd data={faqSchema(service.faqs)} />
      <SectionHeading
        tone="light"
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        subtitle="Answers to the questions we hear most often about this service."
      />
      <div className="mt-12">
        <Accordion items={service.faqs} tone="light" />
      </div>
    </Section>
  );
}
