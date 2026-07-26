import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/sections/shared/CTASection";
import { projects } from "@/content/work";

export const metadata: Metadata = buildMetadata({
  title: "Our Work",
  description:
    "Explore selected digital projects delivered by ClicknHub across environmental technology, real estate, logistics, professional services and more.",
  path: "/our-work",
  keywords: ["clicknhub portfolio", "our work", "digital projects", "case studies", "web development portfolio"],
});

export default function OurWorkPage() {
  return (
    <>
      <Section tone="dark" className="pt-32 md:pt-40">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="glow left-1/4 top-20 h-72 w-72 bg-brand-purple/20" />
        <div className="relative max-w-3xl">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Our Work", path: "/our-work" }]} />
          <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
            Our Work
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            Explore selected digital projects delivered by ClicknHub. Detailed
            case studies for each project are on the way.
          </p>
        </div>
      </Section>

      <Section tone="darker">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={(i % 3) * 0.06}>
              <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40">
                <div className="flex h-40 items-center justify-center border-b border-white/10 bg-surface-2 p-8">
                  <Image
                    src={project.logo}
                    alt={project.name}
                    width={200}
                    height={80}
                    className="max-h-16 w-auto object-contain opacity-80 brightness-0 invert transition-opacity group-hover:opacity-100"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="mb-2 w-fit rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-medium text-brand-blue">
                    {project.industry}
                  </span>
                  <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                    {project.name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.services.map((service) => (
                      <span key={service} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-white/60">
                        {service}
                      </span>
                    ))}
                  </div>
                  <span className="mt-5 text-xs font-medium uppercase tracking-wider text-white/40">
                    Case study coming soon
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection
        heading="Want To Be Our Next Success Story?"
        text="Let's talk about your project and how ClicknHub can help you achieve your goals."
        primaryLabel="Start Your Project"
        secondaryLabel="Speak to an Expert"
      />
    </>
  );
}
