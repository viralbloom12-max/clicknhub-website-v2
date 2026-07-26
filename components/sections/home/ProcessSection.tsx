import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessTimeline } from "@/components/sections/shared/ProcessTimeline";

const steps = [
  { step: "01", title: "Discovery & Strategy", description: "Understanding your business goals, requirements and challenges." },
  { step: "02", title: "Planning & Design", description: "Creating a clear roadmap and digital solution strategy." },
  { step: "03", title: "Development & Implementation", description: "Building, testing and launching high-quality solutions." },
  { step: "04", title: "Growth & Support", description: "Continuous improvement, optimization and ongoing support." },
];

export function ProcessSection() {
  return (
    <Section tone="dark">
      <SectionHeading
        eyebrow="Our Process"
        title="How We Work"
        subtitle="A clear, proven process that keeps your project on track from first conversation to long-term growth."
      />
      <ProcessTimeline steps={steps} />
    </Section>
  );
}
