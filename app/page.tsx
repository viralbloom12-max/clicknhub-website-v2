import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { HeroVideo } from "@/components/sections/home/HeroVideo";
import { TrustStats } from "@/components/sections/home/TrustStats";
import { LogoCarousel } from "@/components/sections/home/LogoCarousel";
import { AboutPreview } from "@/components/sections/home/AboutPreview";
import { ServicesGrid } from "@/components/sections/home/ServicesGrid";
import { WhyChooseUs } from "@/components/sections/home/WhyChooseUs";
import { AISection } from "@/components/sections/home/AISection";
import { ITOutsourcingFeature } from "@/components/sections/home/ITOutsourcingFeature";
import { ProcessSection } from "@/components/sections/home/ProcessSection";
import { IndustriesGrid } from "@/components/sections/home/IndustriesGrid";
import { TestimonialsSection } from "@/components/sections/home/TestimonialsSection";
import { FounderPreview } from "@/components/sections/home/FounderPreview";
import { CTASection } from "@/components/sections/shared/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "Global Digital Solutions & Technology Agency",
  description:
    "ClicknHub is a global digital solutions and technology agency. We help businesses grow through web development, mobile apps, AI, automation and digital marketing.",
  path: "/",
  keywords: [
    "digital solutions agency",
    "web development company",
    "ai automation agency",
    "technology agency",
    "digital transformation",
    "IT outsourcing",
  ],
});

export default function HomePage() {
  return (
    <>
      <HeroVideo />
      <TrustStats />
      <LogoCarousel />
      <AboutPreview />
      <ServicesGrid />
      <WhyChooseUs />
      <AISection />
      <ITOutsourcingFeature />
      <ProcessSection />
      <IndustriesGrid />
      <TestimonialsSection />
      <FounderPreview />
      <CTASection />
    </>
  );
}
