import { Code2, Palette, BrainCircuit, Cloud, Database, ShieldCheck } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

const roles = [
  { icon: Code2, label: "Developers" },
  { icon: Palette, label: "Designers" },
  { icon: BrainCircuit, label: "AI Engineers" },
  { icon: Cloud, label: "Cloud Specialists" },
  { icon: Database, label: "Data Experts" },
  { icon: ShieldCheck, label: "Security Pros" },
];

export function ITOutsourcingFeature() {
  return (
    <Section tone="darker">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-surface-2 to-surface p-8 md:p-14">
        <div className="glow -right-10 -top-10 h-64 w-64 bg-brand-blue/25" />
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="mb-4 inline-block rounded-full border border-brand-blue/30 bg-brand-blue/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-blue">
              IT Resource Outsourcing
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Access Skilled Technology Experts Without Hiring Limitations
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/65">
              Scale your team faster with ClicknHub&apos;s IT resource outsourcing.
              Connect with skilled professionals including developers, designers,
              AI engineers, cloud specialists and digital experts, ready to support
              your projects without long recruitment cycles.
            </p>
            <ButtonLink href="/it-outsourcing" size="md" className="mt-8">
              Explore IT Outsourcing
            </ButtonLink>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {roles.map((role) => (
                <div
                  key={role.label}
                  className="glass flex flex-col items-center justify-center gap-2 rounded-2xl px-3 py-6 text-center"
                >
                  <role.icon className="size-7 text-brand-blue" />
                  <span className="text-xs font-medium text-white/75">{role.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
