"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { assets } from "@/content/assets";
import { useConsultation } from "@/context/ConsultationProvider";
import { Button, ButtonLink } from "@/components/ui/Button";

/**
 * Full-viewport hero with a looping background video and dark overlay.
 * The video is muted, autoplays, loops and hides controls. A poster provides a
 * fast first paint and a fallback on reduced-data connections.
 */
export function HeroVideo() {
  const { open } = useConsultation();

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-ink">
      {/* Background video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        {...(assets.hero.poster ? { poster: assets.hero.poster } : {})}
        preload="metadata"
        aria-hidden="true"
      >
        <source src={assets.hero.video} type="video/mp4" />
      </video>

      {/* Overlays for contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/60 to-ink" />
      <div className="absolute inset-0 bg-ink/40" />

      {/* Content */}
      <div className="container-x relative z-10 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/80 backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-brand-blue" />
            Global Digital Solutions & Technology Agency
          </span>

          <h1 className="mx-auto max-w-4xl font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Building Digital Solutions That{" "}
            <span className="text-gradient">Move Businesses Forward</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            ClicknHub helps businesses grow through technology, AI and strategic
            digital solutions. From websites and apps to automation and digital
            marketing, we turn ideas into results that scale.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button onClick={open} size="lg">
              Schedule a Call
              <ArrowRight className="size-4" />
            </Button>
            <ButtonLink href="#services" variant="outline" size="lg">
              <Play className="size-4" />
              See Our Services
            </ButtonLink>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="flex h-9 w-6 items-start justify-center rounded-full border border-white/25 p-1.5">
          <motion.span
            className="size-1.5 rounded-full bg-white/70"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </section>
  );
}
