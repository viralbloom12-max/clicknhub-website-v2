import {
  Globe2,
  Settings2,
  BrainCircuit,
  Users,
  Target,
  Handshake,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const reasons = [
  { icon: Globe2, title: "Global Expertise", description: "Serving businesses across multiple markets with a truly international perspective." },
  { icon: Settings2, title: "Custom Digital Solutions", description: "Every solution is designed around your specific business goals, not a template." },
  { icon: BrainCircuit, title: "AI-Powered Innovation", description: "We use automation and artificial intelligence to improve efficiency and results." },
  { icon: Users, title: "Experienced Technology Team", description: "Developers, designers, marketers and AI specialists working together on your project." },
  { icon: Target, title: "Business-Focused Approach", description: "Technology built to support real, measurable growth for your business." },
  { icon: Handshake, title: "Long-Term Partnership", description: "We support our clients well beyond project delivery and keep improving results." },
];

export function WhyChooseUs() {
  return (
    <Section tone="dark">
      <div className="glow right-0 top-20 h-72 w-72 bg-brand-blue/15" />
      <SectionHeading
        eyebrow="Why ClicknHub"
        title="Why Businesses Choose ClicknHub"
        subtitle="We combine technical expertise, creativity and a business-first mindset to deliver digital solutions that make a real difference."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason, i) => (
          <Reveal key={reason.title} delay={i * 0.06}>
            <div className="glass h-full rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40">
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 text-brand-blue">
                <reason.icon className="size-6" />
              </div>
              <h3 className="mb-2 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                {reason.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/60">{reason.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
