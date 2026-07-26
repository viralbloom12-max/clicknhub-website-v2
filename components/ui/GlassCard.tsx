import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Glassmorphism card with an optional hover glow. */
export function GlassCard({
  children,
  className,
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass rounded-2xl p-6 md:p-8",
        hover &&
          "transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40 hover:bg-white/[0.06]",
        className,
      )}
    >
      {children}
    </div>
  );
}
