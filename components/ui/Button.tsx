import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";

type Variant = "gradient" | "outline" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 focus-visible:outline-none disabled:opacity-60 disabled:pointer-events-none whitespace-nowrap";

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm md:text-base",
  lg: "px-8 py-4 text-base",
};

const variants: Record<Variant, string> = {
  gradient:
    "cta-border text-white shadow-lg shadow-brand-purple/20 hover:shadow-brand-blue/30 hover:-translate-y-0.5 [background:var(--cta-gradient)]",
  outline:
    "border border-white/20 text-white hover:border-white/50 hover:bg-white/5",
  ghost: "text-white/80 hover:text-white hover:bg-white/5",
  light:
    "bg-ink text-white hover:bg-surface-2 hover:-translate-y-0.5 shadow-sm",
};

type ButtonBaseProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

/** Anchor / Link variant. */
export function ButtonLink({
  variant = "gradient",
  size = "md",
  href,
  children,
  className,
  ...props
}: ButtonBaseProps & { href: string } & Omit<ComponentProps<typeof Link>, "href">) {
  const classes = cn(base, sizes[size], variants[variant], className);
  const isExternal = href.startsWith("http");

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}

/** Native button variant (for opening the consultation modal, submitting forms). */
export function Button({
  variant = "gradient",
  size = "md",
  children,
  className,
  ...props
}: ButtonBaseProps & ComponentProps<"button">) {
  return (
    <button
      className={cn(base, sizes[size], variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}
