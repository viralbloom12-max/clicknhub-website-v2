import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

/**
 * Reusable abstract technology visual used in place of stock imagery. Renders a
 * glassy panel with an orbiting glow, grid and a central brand icon. Pass any
 * Lucide icon to theme it for a given section or service.
 */
export function TechVisual({
  icon: Icon,
  className,
  label,
}: {
  icon: LucideIcon;
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-square w-full overflow-hidden rounded-3xl border border-white/10 bg-surface",
        className,
      )}
    >
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="glow left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 bg-brand-blue/40" />
      <div className="glow right-6 bottom-6 h-40 w-40 bg-brand-purple/40" />

      {/* Orbit rings */}
      <div className="absolute left-1/2 top-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
      <div className="absolute left-1/2 top-1/2 size-[45%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />

      <div className="absolute left-1/2 top-1/2 flex size-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-blue to-brand-purple shadow-2xl shadow-brand-purple/30">
        <Icon className="size-11 text-white" />
      </div>

      {label && (
        <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs font-medium uppercase tracking-widest text-white/50">
          {label}
        </span>
      )}
    </div>
  );
}
