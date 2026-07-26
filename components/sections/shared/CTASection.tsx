"use client";

import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { useConsultation } from "@/context/ConsultationProvider";

/**
 * Reusable final conversion section. Both buttons open the global consultation
 * modal. Used on the homepage and across service and landing pages.
 */
export function CTASection({
  heading = "Ready To Build Your Next Digital Solution?",
  text = "Talk with our experts and discover how ClicknHub can help your business grow through technology, AI and digital innovation.",
  primaryLabel = "Speak to an Expert",
  secondaryLabel = "Get a Quote",
}: {
  heading?: string;
  text?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
}) {
  const { open } = useConsultation();

  return (
    <Section tone="dark" className="border-t border-white/10">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-blue-cta/20 via-surface to-brand-purple-cta/20 px-6 py-14 text-center md:px-14 md:py-20">
        <div className="glow left-1/4 top-0 h-64 w-64 bg-brand-blue/30" />
        <div className="glow right-1/4 bottom-0 h-64 w-64 bg-brand-purple/30" />

        <Reveal className="relative z-10">
          <h2 className="mx-auto max-w-3xl font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            {heading}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            {text}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button onClick={open} size="lg">
              {primaryLabel}
            </Button>
            <Button onClick={open} variant="outline" size="lg">
              {secondaryLabel}
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
