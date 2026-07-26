"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/fields";
import {
  consultationSchema,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
  type ConsultationValues,
} from "@/lib/validation";
import { submitConsultation } from "@/lib/leads";

const formatBudget = (v: number) =>
  v >= 100000 ? "$100,000+" : `$${v.toLocaleString()}`;

/** The single consultation form used by every CTA across the site. */
export function ConsultationForm({ onSuccess }: { onSuccess?: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues: { budget: 5000 },
  });

  const budget = watch("budget");

  const onSubmit = async (values: ConsultationValues) => {
    setServerError(null);
    const result = await submitConsultation(values);
    if (result.ok) {
      setSubmitted(true);
      onSuccess?.();
    } else {
      setServerError(result.error || "Something went wrong. Please try again.");
    }
  };

  if (submitted) {
    return (
      <div className="py-8 text-center">
        <CheckCircle2 className="mx-auto mb-4 size-14 text-brand-blue" />
        <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
          Thank you for contacting ClicknHub
        </h3>
        <p className="mx-auto mt-3 max-w-md text-white/65">
          Our team will review your project and contact you within 12 to 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div>
        <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
          Let&apos;s build something powerful
        </h3>
        <p className="mt-1 text-sm text-white/60">
          Tell us about your project and we will get back to you within 12 to 24 hours.
        </p>
      </div>

      {/* Honeypot field, visually hidden from real users */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px]"
        {...register("website")}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Full Name" required error={errors.fullName?.message} {...register("fullName")} />
        <Input label="Company / Organization" {...register("company")} />
        <Input label="Phone Number" required type="tel" error={errors.phone?.message} {...register("phone")} />
        <Input label="Email Address" required type="email" error={errors.email?.message} {...register("email")} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Service Interested In"
          required
          options={SERVICE_OPTIONS}
          error={errors.service?.message}
          {...register("service")}
        />
        <Select
          label="Project Timeline"
          required
          options={TIMELINE_OPTIONS}
          error={errors.timeline?.message}
          {...register("timeline")}
        />
      </div>

      <div>
        <label htmlFor="budget" className="mb-1.5 block text-sm font-medium text-white/80">
          Estimated Budget: <span className="text-brand-blue">{formatBudget(budget)}</span>
        </label>
        <input
          id="budget"
          type="range"
          min={500}
          max={100000}
          step={500}
          className="w-full accent-brand-blue"
          {...register("budget", { valueAsNumber: true })}
        />
        <div className="mt-1 flex justify-between text-xs text-white/40">
          <span>$500</span>
          <span>$100,000+</span>
        </div>
      </div>

      <Textarea
        label="Project Description"
        placeholder="Tell us about your goals, challenges and what you would like to achieve."
        {...register("message")}
      />

      {serverError && <p className="text-sm text-brand-pink">{serverError}</p>}

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending...
          </>
        ) : (
          "Send Request"
        )}
      </Button>
    </form>
  );
}
