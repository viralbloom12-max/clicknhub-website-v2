import Image from "next/image";
import { clients } from "@/content/clients";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Infinite horizontal logo marquee. The list is duplicated so the CSS marquee
 * animation loops seamlessly. Hovering pauses the motion (see globals.css).
 */
export function LogoCarousel() {
  const loop = [...clients, ...clients];

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-ink py-16 md:py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Clients"
          title="Trusted by Businesses Across Industries"
          subtitle="Trusted partnerships. Real digital transformation."
        />
      </div>

      <div className="marquee-pause relative mt-12 flex overflow-hidden">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />

        <div className="animate-marquee flex shrink-0 items-center gap-12 pr-12">
          {loop.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              className="flex h-12 w-36 shrink-0 items-center justify-center"
              title={client.name}
            >
              <Image
                src={client.logo}
                alt={client.name}
                width={144}
                height={48}
                className="max-h-12 w-auto object-contain opacity-70 brightness-0 invert transition-opacity duration-300 hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
