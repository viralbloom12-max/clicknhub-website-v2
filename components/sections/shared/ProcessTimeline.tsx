import { Reveal } from "@/components/ui/Reveal";

export type ProcessStep = { step: string; title: string; description: string };

/**
 * Animated four-step timeline used on the homepage ("How We Work") and on every
 * service page ("Our Approach"). Steps are passed in so copy stays specific.
 */
export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  return (
    <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {/* Connector line on large screens */}
      <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />

      {steps.map((step, i) => (
        <Reveal key={step.step} delay={i * 0.1}>
          <div className="relative">
            <div className="mb-5 flex size-16 items-center justify-center rounded-2xl border border-white/10 bg-surface font-[family-name:var(--font-display)] text-xl font-bold text-gradient">
              {step.step}
            </div>
            <h3 className="mb-2 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
              {step.title}
            </h3>
            <p className="text-sm leading-relaxed text-white/60">{step.description}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
