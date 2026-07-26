import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { LegalLayout, LegalBlock } from "@/components/sections/shared/LegalLayout";
import { company } from "@/content/company";

export const metadata: Metadata = buildMetadata({
  title: "Terms and Conditions",
  description: "The terms that govern your use of the ClicknHub website and services.",
  path: "/legal/terms",
});

export default function TermsPage() {
  return (
    <LegalLayout title="Terms and Conditions" updated="July 2026" breadcrumbLabel="Terms" breadcrumbPath="/legal/terms">
      <p>
        These Terms and Conditions govern your use of the ClicknHub website. By
        accessing or using our website, you agree to these terms. Please read them
        carefully.
      </p>

      <LegalBlock heading="Use of Our Website">
        <p>
          You may use our website for lawful purposes only. You agree not to use the
          website in any way that could damage, disable or impair it, or interfere
          with any other party&apos;s use of the website.
        </p>
      </LegalBlock>

      <LegalBlock heading="Intellectual Property">
        <p>
          The content, design, logos and materials on this website are the property
          of ClicknHub unless otherwise stated, and are protected by applicable
          intellectual property laws. You may not reproduce or reuse them without
          permission.
        </p>
      </LegalBlock>

      <LegalBlock heading="Services">
        <p>
          Information about our services is provided for general purposes. Specific
          project terms, deliverables and pricing are agreed separately in a proposal
          or contract before work begins.
        </p>
      </LegalBlock>

      <LegalBlock heading="Limitation of Liability">
        <p>
          Our website is provided on an as-is basis. To the fullest extent permitted
          by law, ClicknHub is not liable for any indirect or consequential loss
          arising from your use of the website.
        </p>
      </LegalBlock>

      <LegalBlock heading="Changes to These Terms">
        <p>
          We may update these terms from time to time. Continued use of the website
          after changes are posted constitutes acceptance of the updated terms.
        </p>
      </LegalBlock>

      <LegalBlock heading="Contact Us">
        <p>For questions about these terms, contact us at {company.email}.</p>
      </LegalBlock>
    </LegalLayout>
  );
}
