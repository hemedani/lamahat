import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const controlClass =
  "w-full rounded-xl border border-line bg-bg-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-faint transition focus:border-saffron/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron/30 disabled:cursor-not-allowed disabled:opacity-60";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(controlClass, className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(controlClass, "min-h-28 resize-y leading-7", className)} {...props} />;
}

export function Label({ className, ...props }: ComponentProps<"label">) {
  return <label className={cn("text-xs font-semibold uppercase tracking-[0.12em] text-muted", className)} {...props} />;
}

interface FieldProps {
  label: ReactNode;
  htmlFor?: string;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

export function Field({ label, htmlFor, hint, error, required, className, children }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={htmlFor}>
        {label}
        {required ? <span className="ms-1 text-rose">*</span> : null}
      </Label>
      {children}
      {error ? (
        <p className="text-xs leading-5 text-rose" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs leading-5 text-faint">{hint}</p>
      ) : null}
    </div>
  );
}

export function FieldSet({
  legend,
  description,
  children,
  className,
}: {
  legend: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <fieldset className={cn("flex flex-col gap-4 border-0 p-0", className)}>
      <legend className="text-sm font-semibold text-ink">{legend}</legend>
      {description ? <p className="-mt-2 text-xs leading-5 text-muted">{description}</p> : null}
      {children}
    </fieldset>
  );
}
