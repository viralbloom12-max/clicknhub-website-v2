import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { testimonials } from "@/content/testimonials";

export function TestimonialsSection() {
  // Show real testimonials first, then a couple of clearly-labeled placeholders.
  const ordered = [...testimonials].sort(
    (a, b) => Number(a.placeholder) - Number(b.placeholder),
  );

  return (
    <Section tone="dark">
      <div className="glow left-1/3 top-0 h-72 w-72 bg-brand-purple/15" />
      <SectionHeading
        eyebrow="Testimonials"
        title="What Our Clients Say"
        subtitle="Real feedback from businesses we have helped grow through technology and digital solutions."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {ordered.map((item, i) => (
          <TestimonialCard key={`${item.client}-${i}`} item={item} />
        ))}
      </div>
    </Section>
  );
}
