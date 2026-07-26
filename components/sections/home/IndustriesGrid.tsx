import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { industries } from "@/content/industries";

export function IndustriesGrid() {
  return (
    <Section tone="darker">
      <SectionHeading
        eyebrow="Industries"
        title="Industries We Serve"
        subtitle="We deliver digital solutions tailored to the needs and standards of a wide range of industries."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((industry, i) => (
          <Reveal key={industry.name} delay={i * 0.05}>
            <div className="glass group h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40">
              <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-white/5 text-brand-blue transition-colors group-hover:bg-brand-blue/15">
                <industry.icon className="size-6" />
              </div>
              <h3 className="mb-1.5 text-base font-semibold text-white">{industry.name}</h3>
              <p className="text-xs leading-relaxed text-white/55">{industry.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
