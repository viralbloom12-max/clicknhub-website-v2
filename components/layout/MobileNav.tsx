"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { mainNav, serviceLinks } from "@/content/navigation";
import { useConsultation } from "@/context/ConsultationProvider";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const { open: openConsult } = useConsultation();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/70" onClick={onClose} />
          <motion.aside
            className="glass-strong absolute right-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto p-6"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                Menu
              </span>
              <button onClick={onClose} aria-label="Close menu" className="p-2 text-white">
                <X className="size-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {mainNav.map((item) =>
                item.children ? (
                  <div key={item.href}>
                    <button
                      onClick={() => setServicesOpen((v) => !v)}
                      className="flex w-full items-center justify-between py-3 text-left text-lg font-medium text-white"
                    >
                      {item.label}
                      <ChevronDown
                        className={cn("size-5 transition-transform", servicesOpen && "rotate-180")}
                      />
                    </button>
                    {servicesOpen && (
                      <div className="ml-3 flex flex-col gap-1 border-l border-white/10 pl-3 pb-2">
                        {serviceLinks.map((s) => (
                          <Link
                            key={s.href}
                            href={s.href}
                            onClick={onClose}
                            className="py-2 text-sm text-white/70 hover:text-white"
                          >
                            {s.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="py-3 text-lg font-medium text-white/90 hover:text-white"
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </nav>

            <Button
              onClick={() => {
                onClose();
                openConsult();
              }}
              size="lg"
              className="mt-8 w-full"
            >
              Speak to an Expert
            </Button>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
