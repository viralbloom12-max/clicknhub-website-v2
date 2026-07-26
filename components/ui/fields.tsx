import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";
import { forwardRef } from "react";

const fieldBase =
  "w-full rounded-xl border border-white/12 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 transition-colors focus:border-brand-blue/60 focus:bg-white/[0.07] focus:outline-none";

function Label({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-white/80">
      {children}
      {required && <span className="ml-0.5 text-brand-pink">*</span>}
    </label>
  );
}

function ErrorText({ children }: { children?: ReactNode }) {
  if (!children) return null;
  return <p className="mt-1 text-xs text-brand-pink">{children}</p>;
}

type FieldWrap = { label: string; name: string; required?: boolean; error?: string };

export const Input = forwardRef<
  HTMLInputElement,
  FieldWrap & ComponentProps<"input">
>(function Input({ label, name, required, error, className, ...props }, ref) {
  return (
    <div>
      <Label htmlFor={name} required={required}>
        {label}
      </Label>
      <input
        ref={ref}
        id={name}
        name={name}
        aria-invalid={!!error}
        className={cn(fieldBase, error && "border-brand-pink/60", className)}
        {...props}
      />
      <ErrorText>{error}</ErrorText>
    </div>
  );
});

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  FieldWrap & ComponentProps<"textarea">
>(function Textarea({ label, name, required, error, className, ...props }, ref) {
  return (
    <div>
      <Label htmlFor={name} required={required}>
        {label}
      </Label>
      <textarea
        ref={ref}
        id={name}
        name={name}
        aria-invalid={!!error}
        className={cn(fieldBase, "min-h-28 resize-y", error && "border-brand-pink/60", className)}
        {...props}
      />
      <ErrorText>{error}</ErrorText>
    </div>
  );
});

export const Select = forwardRef<
  HTMLSelectElement,
  FieldWrap & { options: readonly string[] } & ComponentProps<"select">
>(function Select({ label, name, required, error, options, className, ...props }, ref) {
  return (
    <div>
      <Label htmlFor={name} required={required}>
        {label}
      </Label>
      <select
        ref={ref}
        id={name}
        name={name}
        aria-invalid={!!error}
        className={cn(fieldBase, "appearance-none bg-surface-2", error && "border-brand-pink/60", className)}
        {...props}
      >
        <option value="">Select an option</option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-surface-2 text-white">
            {o}
          </option>
        ))}
      </select>
      <ErrorText>{error}</ErrorText>
    </div>
  );
});
