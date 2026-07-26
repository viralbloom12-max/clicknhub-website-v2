import type { Metadata } from "next";
import Image from "next/image";
import { Linkedin, Target, Eye, Globe2 } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { TechVisual } from "@/components/ui/TechVisual";
import { TeamCard } from "@/components/cards/TeamCard";
import { CTASection } from "@/components/sections/shared/CTASection";
import { team } from "@/content/team";
import { assets } from "@/content/assets";
import { company } from "@/content/company";

export const metadata: Metadata = buildMetadata({
  title: "About ClicknHub",
  description:
    "ClicknHub is a global digital solutions company registered in the USA and Ghana, with teams in Pakistan and Ghana. Learn about our story, mission and team.",
  path: "/about",
  keywords: ["about clicknhub", "digital agency team", "global digital solutions company", "james akpo"],
});

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <Section tone="dark" className="pt-32 md:pt-40">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="glow left-1/4 top-20 h-72 w-72 bg-brand-purple/20" />
        <div className="relative grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
            <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Building Digital Solutions With A Global Perspective
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              ClicknHub is a global digital solutions and technology agency
              helping businesses turn ideas into powerful digital experiences.
              We combine technology, creativity and AI to drive real growth.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <TechVisual icon={Globe2} label="USA · Ghana · Pakistan" className="mx-auto max-w-md" />
          </Reveal>
        </div>
      </Section>

      {/* Company story */}
      <Section tone="light">
        <div className="mx-auto max-w-3xl">
          <SectionHeading tone="light" align="left" eyebrow="Our Story" title="A Company Built On Global Experience" />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-surface/70">
            <p>
              Our founder&apos;s journey began in Africa, where the demand for
              innovative digital solutions highlighted the importance of
              technology, cultural understanding and localized strategies.
            </p>
            <p>
              Through experience across international markets including the UK and
              USA, ClicknHub developed a global perspective that helps businesses
              create solutions designed for their unique audiences. Today we are a
              registered company in the USA and Ghana, with skilled teams working
              from Pakistan and Ghana workspaces.
            </p>
            <p>
              That combination of global reach and local understanding is what
              allows us to deliver digital solutions that genuinely fit the
              businesses and markets we serve.
            </p>
          </div>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section tone="darker">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="glass h-full rounded-2xl p-8">
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 text-brand-blue">
                <Target className="size-6" />
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">Our Mission</h2>
              <p className="mt-3 leading-relaxed text-white/65">
                To empower businesses with innovative digital solutions that drive
                sustainable growth and create long-term partnerships.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass h-full rounded-2xl p-8">
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple/20 to-brand-pink/20 text-brand-purple">
                <Eye className="size-6" />
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">Our Vision</h2>
              <p className="mt-3 leading-relaxed text-white/65">
                To become a leading global digital solutions partner recognized for
                innovation, quality and client success.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Founder */}
      <Section tone="dark">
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
              Our Founder&apos;s Journey
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight text-white sm:text-4xl">
              James Akpo, Founder & CEO
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-white/65">
              <p>
                James founded ClicknHub to bridge the gap between world-class
                technology and the real needs of growing businesses. His journey
                began in Africa and expanded through exposure to the UK and USA
                markets, shaping a global perspective on digital solutions.
              </p>
              <p>
                Under his leadership, ClicknHub has grown into an international
                digital solutions company that helps businesses across industries
                build, automate and scale with confidence.
              </p>
            </div>
            <a
              href={company.socials.founderLinkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              <Linkedin className="size-4 text-brand-blue" />
              Connect with James on LinkedIn
            </a>
          </Reveal>
        </div>
      </Section>

      {/* Team */}
      <Section tone="darker">
        <SectionHeading
          eyebrow="Our Team"
          title="Meet Our Team"
          subtitle="A dedicated group of developers, designers, marketers and specialists working together to deliver results for our clients."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
