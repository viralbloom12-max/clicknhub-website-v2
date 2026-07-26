import { BrainCircuit, Workflow, Boxes, LineChart } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { TechVisual } from "@/components/ui/TechVisual";

const capabilities = [
  { icon: Workflow, title: "Workflow Automation", text: "Remove repetitive manual tasks and speed up operations." },
  { icon: Boxes, title: "AI Integrations", text: "Add intelligent features to the tools you already use." },
  { icon: BrainCircuit, title: "Intelligent Systems", text: "Custom AI built around your specific business needs." },
  { icon: LineChart, title: "Data-Driven Solutions", text: "Turn your data into faster, smarter decisions." },
];

export function AISection() {
  return (
    <Section tone="dark" className="border-y border-white/10 bg-surface">
      <div className="bg-grid absolute inset-0 opacity-30" />
      <div className="glow left-10 top-10 h-72 w-72 bg-brand-purple/25" />

      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <TechVisual icon={BrainCircuit} label="AI & Automation" />
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <span className="mb-4 inline-block rounded-full border border-brand-purple/30 bg-brand-purple/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-purple">
            AI & Digital Transformation
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Transform Your Business With AI and Automation
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/65">
            ClicknHub helps businesses automate workflows, improve operations and
            create smarter digital experiences using artificial intelligence. We
            focus on practical solutions that save time, reduce errors and deliver
            measurable results.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {capabilities.map((cap) => (
              <div key={cap.title} className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-purple">
                  <cap.icon className="size-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{cap.title}</div>
                  <div className="text-xs text-white/55">{cap.text}</div>
                </div>
              </div>
            ))}
          </div>

          <ButtonLink href="/services/ai-development-automation" size="md" className="mt-8">
            Explore AI Solutions
          </ButtonLink>
        </Reveal>
      </div>
    </Section>
  );
}
