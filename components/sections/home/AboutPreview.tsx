import { Globe2, CheckCircle2 } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { TechVisual } from "@/components/ui/TechVisual";

const points = [
  "Registered in the USA with a growing presence in Ghana",
  "Skilled teams working from Pakistan and Ghana workspaces",
  "AI-powered solutions, web development and digital growth",
];

export function AboutPreview() {
  return (
    <Section tone="dark">
      <div className="glow -left-20 top-10 h-72 w-72 bg-brand-purple/20" />
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="mb-4 inline-block rounded-full border border-brand-blue/30 bg-brand-blue/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-blue">
            About ClicknHub
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Technology Solutions Built Around Your Business Goals
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/65">
            ClicknHub is a global digital solutions company helping businesses
            transform ideas into powerful digital experiences. We combine
            technology, creativity and AI to help companies improve their online
            presence, automate processes and scale with confidence.
          </p>
          <ul className="mt-7 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-white/80">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-blue" />
                <span className="text-sm sm:text-base">{point}</span>
              </li>
            ))}
          </ul>
          <ButtonLink href="/about" variant="gradient" size="md" className="mt-8">
            Learn More About Us
          </ButtonLink>
        </Reveal>

        <Reveal delay={0.15}>
          <TechVisual icon={Globe2} label="Global digital solutions" />
        </Reveal>
      </div>
    </Section>
  );
}
