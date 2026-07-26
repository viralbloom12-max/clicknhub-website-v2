import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { LegalLayout, LegalBlock } from "@/components/sections/shared/LegalLayout";
import { company } from "@/content/company";

export const metadata: Metadata = buildMetadata({
  title: "Accessibility Statement",
  description: "ClicknHub is committed to making our website accessible to as many people as possible.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <LegalLayout title="Accessibility Statement" updated="July 2026" breadcrumbLabel="Accessibility" breadcrumbPath="/accessibility">
      <p>
        ClicknHub is committed to making our website accessible to as many people as
        possible, including people with disabilities. We aim to follow widely
        recognized accessibility best practices and continue to improve over time.
      </p>

      <LegalBlock heading="Our Approach">
        <p>We work to make our website usable for everyone by:</p>
        <ul className="ml-5 list-disc space-y-1.5">
          <li>Using semantic HTML and clear structure</li>
          <li>Providing text alternatives for meaningful images</li>
          <li>Supporting keyboard navigation and visible focus states</li>
          <li>Maintaining strong color contrast for readability</li>
          <li>Respecting reduced-motion preferences</li>
        </ul>
      </LegalBlock>

      <LegalBlock heading="Ongoing Improvement">
        <p>
          Accessibility is an ongoing effort. We regularly review our website and
          make improvements as standards and technologies evolve.
        </p>
      </LegalBlock>

      <LegalBlock heading="Feedback">
        <p>
          If you experience any difficulty accessing part of our website, please let
          us know at {company.email} so we can help and continue to improve.
        </p>
      </LegalBlock>
    </LegalLayout>
  );
}
