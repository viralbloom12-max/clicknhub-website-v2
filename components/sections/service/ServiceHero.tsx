import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ConsultationButton } from "@/components/ui/ConsultationButton";
import { TechVisual } from "@/components/ui/TechVisual";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { Service } from "@/content/services";

export function ServiceHero({ service }: { service: Service }) {
  return (
    <Section tone="dark" className="pt-32 md:pt-40">
      <div className="bg-grid absolute inset-0 opacity-30" />
      <div className="glow -left-10 top-20 h-72 w-72 bg-brand-blue/20" />
      <div className="glow right-0 bottom-0 h-72 w-72 bg-brand-purple/20" />

      <div className="relative grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: service.shortTitle, path: `/services/${service.slug}` },
            ]}
          />
          <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            {service.heroDescription}
          </p>
          <div className="mt-9">
            <ConsultationButton size="lg">Speak to an Expert</ConsultationButton>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <TechVisual icon={service.icon} label={service.shortTitle} className="mx-auto max-w-md" />
        </Reveal>
      </div>
    </Section>
  );
}
