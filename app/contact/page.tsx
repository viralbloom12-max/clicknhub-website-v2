import type { Metadata } from "next";
import { Mail, Phone, MapPin, MessageCircle, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { company } from "@/content/company";

export const metadata: Metadata = buildMetadata({
  title: "Contact ClicknHub",
  description:
    "Get in touch with ClicknHub to speak with an expert, book a consultation or start your project. We respond within 12 to 24 hours.",
  path: "/contact",
  keywords: ["contact clicknhub", "speak to an expert", "book a consultation", "digital agency contact"],
});

export default function ContactPage() {
  return (
    <>
      <Section tone="dark" className="pt-32 md:pt-40">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="glow left-1/4 top-20 h-72 w-72 bg-brand-blue/20" />
        <div className="relative max-w-3xl">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
          <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
            Let&apos;s Build Something Together
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            Have a project in mind or a question about our services? Reach out and
            our team will get back to you within 12 to 24 hours.
          </p>
        </div>
      </Section>

      <Section tone="darker" className="pt-0 md:pt-0">
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Contact details */}
          <Reveal className="lg:col-span-2">
            <div className="space-y-6">
              <ContactItem icon={Mail} label="Email">
                <a href={`mailto:${company.email}`} className="hover:text-brand-blue">
                  {company.email}
                </a>
              </ContactItem>
              <ContactItem icon={Phone} label="Phone">
                <a href={`tel:${company.phones.mainRaw}`} className="block hover:text-brand-blue">
                  {company.phones.main}
                </a>
                <a href={`tel:${company.phones.supportRaw}`} className="block hover:text-brand-blue">
                  {company.phones.support} (Support)
                </a>
              </ContactItem>
              <ContactItem icon={MessageCircle} label="WhatsApp">
                <a href={company.whatsapp.link} target="_blank" rel="noopener noreferrer" className="hover:text-brand-blue">
                  {company.whatsapp.number}
                </a>
              </ContactItem>
              <ContactItem icon={Clock} label="Response Time">
                Within 12 to 24 hours
              </ContactItem>
              {company.offices.map((office) => (
                <ContactItem key={office.label} icon={MapPin} label={office.label}>
                  {office.lines.join(", ")}
                </ContactItem>
              ))}
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <ContactForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}

function ContactItem({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Mail;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 text-brand-blue">
        <Icon className="size-5" />
      </div>
      <div>
        <div className="text-sm font-semibold text-white">{label}</div>
        <div className="text-sm text-white/65">{children}</div>
      </div>
    </div>
  );
}
