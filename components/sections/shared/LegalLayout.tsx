import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { ReactNode } from "react";

/** Shared layout for legal and policy pages: readable, well-structured prose. */
export function LegalLayout({
  title,
  updated,
  breadcrumbLabel,
  breadcrumbPath,
  children,
}: {
  title: string;
  updated: string;
  breadcrumbLabel: string;
  breadcrumbPath: string;
  children: ReactNode;
}) {
  return (
    <Section tone="dark" className="pt-32 md:pt-40">
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: breadcrumbLabel, path: breadcrumbPath },
          ]}
        />
        <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-white/50">Last updated: {updated}</p>
        <div className="legal-prose mt-10 space-y-6 text-white/70">{children}</div>
      </div>
    </Section>
  );
}

/** Small heading + body helper for legal sections. */
export function LegalBlock({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 font-[family-name:var(--font-display)] text-xl font-semibold text-white">
        {heading}
      </h2>
      <div className="space-y-3 leading-relaxed">{children}</div>
    </div>
  );
}
