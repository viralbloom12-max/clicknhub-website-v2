import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { LegalLayout, LegalBlock } from "@/components/sections/shared/LegalLayout";
import { company } from "@/content/company";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How ClicknHub collects, uses and protects the personal information you share with us.",
  path: "/legal/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="July 2026" breadcrumbLabel="Privacy Policy" breadcrumbPath="/legal/privacy-policy">
      <p>
        This Privacy Policy explains how ClicknHub collects, uses and protects the
        information you provide when you use our website or contact us. By using our
        website, you agree to the practices described here.
      </p>

      <LegalBlock heading="Information We Collect">
        <p>
          We collect information you provide directly, such as your name, email
          address, phone number, company name and project details when you submit a
          form or request a consultation. We may also collect basic technical
          information such as browser type and pages visited to improve our website.
        </p>
      </LegalBlock>

      <LegalBlock heading="How We Use Your Information">
        <p>We use the information you provide to:</p>
        <ul className="ml-5 list-disc space-y-1.5">
          <li>Respond to your inquiries and consultation requests</li>
          <li>Provide and improve our services</li>
          <li>Communicate with you about your project</li>
          <li>Send relevant updates where you have agreed to receive them</li>
        </ul>
      </LegalBlock>

      <LegalBlock heading="How We Protect Your Information">
        <p>
          We use appropriate technical and organizational measures to protect your
          information against unauthorized access, loss or misuse. Access to lead
          information is restricted to authorized team members.
        </p>
      </LegalBlock>

      <LegalBlock heading="Sharing Your Information">
        <p>
          We do not sell your personal information. We may share information with
          trusted service providers who help us operate our website and communicate
          with you, and only to the extent necessary to provide those services.
        </p>
      </LegalBlock>

      <LegalBlock heading="Your Rights">
        <p>
          You may request access to, correction of or deletion of your personal
          information. To make a request, contact us at {company.email}.
        </p>
      </LegalBlock>

      <LegalBlock heading="Contact Us">
        <p>
          If you have questions about this Privacy Policy, please contact us at{" "}
          {company.email}.
        </p>
      </LegalBlock>
    </LegalLayout>
  );
}
