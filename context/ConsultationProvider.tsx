"use client";

import { createContext, useCallback, useContext, useState } from "react";
import type { ReactNode } from "react";
import { Modal } from "@/components/ui/Modal";
import { ConsultationForm } from "@/components/forms/ConsultationForm";

type ConsultationContext = {
  open: () => void;
  close: () => void;
};

const Ctx = createContext<ConsultationContext | null>(null);

/**
 * Provides a single global consultation modal. Every CTA button on the site
 * (Speak to an Expert, Get a Quote, Schedule a Call, Start Your Project, etc.)
 * calls `open()` from useConsultation() so there is one form and one code path.
 */
export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <Ctx.Provider value={{ open, close }}>
      {children}
      <Modal open={isOpen} onClose={close} title="Request a consultation">
        <ConsultationForm />
      </Modal>
    </Ctx.Provider>
  );
}

export function useConsultation() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useConsultation must be used within ConsultationProvider");
  return ctx;
}
