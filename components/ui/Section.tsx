import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Tone = "dark" | "darker" | "light" | "gradient";

const tones: Record<Tone, string> = {
  dark: "bg-ink text-white",
  darker: "bg-surface text-white",
  light: "bg-white text-surface",
  gradient: "bg-ink text-white",
};

/**
 * Section wrapper controlling vertical rhythm and light/dark tone. The `light`
 * tone flips text color for readability-focused sections (services, testimonials).
 */
export function Section({
  children,
  tone = "dark",
  className,
  containerClassName,
  id,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  containerClassName?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden py-20 md:py-28",
        tones[tone],
        className,
      )}
    >
      <div className={cn("container-x relative z-10", containerClassName)}>
        {children}
      </div>
    </section>
  );
}
