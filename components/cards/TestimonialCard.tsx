import Image from "next/image";
import { Quote } from "lucide-react";
import type { Testimonial } from "@/content/testimonials";
import { cn } from "@/lib/utils";

/** Testimonial card. Placeholder entries are clearly labeled and never styled as real. */
export function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <figure
      className={cn(
        "flex h-full flex-col rounded-2xl border p-6 md:p-8",
        item.placeholder
          ? "border-dashed border-white/15 bg-white/[0.02]"
          : "glass",
      )}
    >
      <Quote className="mb-4 size-8 text-brand-blue/60" />
      {item.placeholder && (
        <span className="mb-3 inline-block w-fit rounded-full bg-brand-amber/15 px-3 py-1 text-xs font-medium text-brand-amber">
          Placeholder testimonial - replace before launch
        </span>
      )}
      <blockquote className="flex-1 text-base leading-relaxed text-white/80">
        {item.quote}
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4 border-t border-white/10 pt-5">
        {item.logo ? (
          <div className="flex h-10 w-20 items-center justify-start">
            <Image
              src={item.logo}
              alt={item.client}
              width={80}
              height={40}
              className="max-h-10 w-auto object-contain brightness-0 invert"
            />
          </div>
        ) : (
          <div className="flex size-10 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
            {item.client.charAt(0)}
          </div>
        )}
        <div>
          <div className="text-sm font-semibold text-white">{item.client}</div>
          <div className="text-xs text-white/50">{item.service}</div>
        </div>
      </figcaption>
    </figure>
  );
}
