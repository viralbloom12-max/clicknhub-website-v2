import Image from "next/image";
import { Linkedin } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { assets } from "@/content/assets";
import { company } from "@/content/company";

export function FounderPreview() {
  return (
    <Section tone="darker">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative mx-auto max-w-sm">
            <div className="glow left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 bg-brand-blue/25" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-surface-2 to-surface">
              <Image
                src={assets.founder.image}
                alt={assets.founder.alt}
                width={480}
                height={560}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <span className="mb-4 inline-block rounded-full border border-brand-blue/30 bg-brand-blue/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-blue">
            Our Founder
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Our Founder&apos;s Journey
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/65">
            Our founder&apos;s journey began in Africa, where the demand for
            innovative digital solutions highlighted the importance of technology,
            cultural understanding and localized strategies. Through experience
            across international markets including the UK and USA, that vision grew
            into ClicknHub, a company built to help businesses succeed globally.
          </p>
          <p className="mt-4 text-base leading-relaxed text-white/65">
            Today, ClicknHub brings a global perspective to every project, helping
            companies create digital solutions designed for their unique audiences.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink href="/about" size="md">
              Meet Our Team
            </ButtonLink>
            <a
              href={company.socials.founderLinkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              <Linkedin className="size-4 text-brand-blue" />
              James Akpo on LinkedIn
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
