import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: "Thank You",
  description: "Thank you for contacting ClicknHub. Our team will review your request and get back to you within 12 to 24 hours.",
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <Section tone="dark" className="flex min-h-[80svh] items-center pt-32">
      <div className="glow left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 bg-brand-blue/25" />
      <div className="relative mx-auto max-w-xl text-center">
        <CheckCircle2 className="mx-auto mb-6 size-16 text-brand-blue" />
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
          Thank You For Contacting ClicknHub
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-white/70">
          Our team will review your project and contact you within 12 to 24 hours.
          In the meantime, feel free to explore our work and services.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ButtonLink href="/" size="lg">
            Back to Home
          </ButtonLink>
          <ButtonLink href="/our-work" variant="outline" size="lg">
            View Our Work
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
