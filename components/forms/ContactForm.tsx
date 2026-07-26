"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/fields";
import { contactSchema, type ContactValues } from "@/lib/validation";
import { submitContact } from "@/lib/leads";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (values: ContactValues) => {
    setServerError(null);
    const result = await submitContact(values);
    if (result.ok) setSubmitted(true);
    else setServerError(result.error || "Something went wrong. Please try again.");
  };

  if (submitted) {
    return (
      <div className="glass rounded-2xl p-8 text-center">
        <CheckCircle2 className="mx-auto mb-4 size-14 text-brand-blue" />
        <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
          Thank you for contacting ClicknHub
        </h3>
        <p className="mx-auto mt-3 max-w-md text-white/65">
          Our team will review your message and contact you within 12 to 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass space-y-4 rounded-2xl p-6 md:p-8" noValidate>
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
        <Input label="Email Address" required type="email" error={errors.email?.message} {...register("email")} />
        <Input label="Phone Number" type="tel" {...register("phone")} />
        <Input label="Subject" {...register("subject")} />
      </div>
      <Textarea
        label="Message"
        required
        placeholder="How can we help your business?"
        error={errors.message?.message}
        {...register("message")}
      />
      {serverError && <p className="text-sm text-brand-pink">{serverError}</p>}
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending...
          </>
        ) : (
          "Send Message"
        )}
      </Button>
    </form>
  );
}
