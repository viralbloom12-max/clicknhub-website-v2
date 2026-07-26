import { Section } from "@/components/ui/Section";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Reveal } from "@/components/ui/Reveal";
import { stats } from "@/content/stats";

/** Animated trust statistics that count up on scroll. */
export function TrustStats() {
  return (
    <Section tone="darker" className="py-16 md:py-20">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.06}>
            <div className="glass flex h-full flex-col items-center justify-center rounded-2xl px-3 py-6 text-center">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-gradient sm:text-3xl">
                <AnimatedCounter value={stat.value} />
              </div>
              <div className="mt-2 text-xs leading-tight text-white/60">{stat.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
