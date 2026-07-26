"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type FaqItem = { question: string; answer: string };

/** Accessible FAQ accordion. Pair with faqSchema() for SEO rich results. */
export function Accordion({
  items,
  tone = "dark",
}: {
  items: FaqItem[];
  tone?: "dark" | "light";
}) {
  const [open, setOpen] = useState<number | null>(0);
  const light = tone === "light";

  return (
    <div className="mx-auto max-w-3xl divide-y divide-white/10">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={cn(light && "divide-surface/10")}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span
                className={cn(
                  "text-base font-semibold sm:text-lg",
                  light ? "text-surface" : "text-white",
                )}
              >
                {item.question}
              </span>
              <Plus
                className={cn(
                  "size-5 shrink-0 transition-transform duration-300",
                  isOpen && "rotate-45",
                  light ? "text-brand-blue-deep" : "text-brand-blue",
                )}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className={cn(
                      "pb-5 pr-8 leading-relaxed",
                      light ? "text-surface/70" : "text-white/65",
                    )}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
