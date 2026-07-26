import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { LegalLayout, LegalBlock } from "@/components/sections/shared/LegalLayout";
import { company } from "@/content/company";

export const metadata: Metadata = buildMetadata({
  title: "Cookie Policy",
  description: "How ClicknHub uses cookies and similar technologies on our website.",
  path: "/legal/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <LegalLayout title="Cookie Policy" updated="July 2026" breadcrumbLabel="Cookie Policy" breadcrumbPath="/legal/cookie-policy">
      <p>
        This Cookie Policy explains how ClicknHub uses cookies and similar
        technologies when you visit our website.
      </p>

      <LegalBlock heading="What Are Cookies">
        <p>
          Cookies are small text files stored on your device when you visit a
          website. They help the website function correctly and can provide
          information about how the site is used.
        </p>
      </LegalBlock>

      <LegalBlock heading="How We Use Cookies">
        <p>We may use cookies to:</p>
        <ul className="ml-5 list-disc space-y-1.5">
          <li>Ensure the website works properly</li>
          <li>Understand how visitors use the site so we can improve it</li>
          <li>Remember your preferences where applicable</li>
        </ul>
      </LegalBlock>

      <LegalBlock heading="Managing Cookies">
        <p>
          You can control and delete cookies through your browser settings. Please
          note that disabling some cookies may affect how the website functions.
        </p>
      </LegalBlock>

      <LegalBlock heading="Contact Us">
        <p>If you have questions about our use of cookies, contact us at {company.email}.</p>
      </LegalBlock>
    </LegalLayout>
  );
}
