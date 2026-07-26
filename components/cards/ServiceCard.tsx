import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/** Service card used on the homepage grid and services overview page. */
export function ServiceCard({
  title,
  description,
  href,
  icon: Icon,
}: {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}) {
  return (
    <Link
      href={href}
      className="group glass relative flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40 hover:bg-white/[0.06]"
    >
      <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 text-brand-blue transition-colors group-hover:text-white">
        <Icon className="size-6" />
      </div>
      <h3 className="mb-2 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
        {title}
      </h3>
      <p className="mb-5 flex-1 text-sm leading-relaxed text-white/60">{description}</p>
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue">
        Learn More
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
