import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Section tone="dark" className="flex min-h-[85svh] items-center pt-32">
      <div className="glow left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 bg-brand-purple/25" />
      <div className="relative mx-auto max-w-xl text-center">
        <p className="font-[family-name:var(--font-display)] text-7xl font-bold text-gradient sm:text-8xl">404</p>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-white/65">
          The page you are looking for does not exist or may have moved. Let&apos;s
          get you back on track.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ButtonLink href="/" size="lg">
            Back to Home
          </ButtonLink>
          <ButtonLink href="/services" variant="outline" size="lg">
            Explore Services
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
