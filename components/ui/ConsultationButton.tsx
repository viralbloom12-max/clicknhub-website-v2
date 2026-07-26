"use client";

import { Button } from "@/components/ui/Button";
import { useConsultation } from "@/context/ConsultationProvider";
import type { ComponentProps } from "react";

/**
 * CTA button that opens the global consultation modal. Use this for every
 * "Speak to an Expert", "Get a Quote", "Schedule a Call", "Start Your Project"
 * style call to action so they all share the same popup.
 */
export function ConsultationButton(
  props: Omit<ComponentProps<typeof Button>, "onClick">,
) {
  const { open } = useConsultation();
  return <Button onClick={open} {...props} />;
}
