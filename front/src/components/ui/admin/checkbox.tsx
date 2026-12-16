"use client";

import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from "react";
import { CheckIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export const Checkbox = forwardRef<
  ElementRef<typeof CheckboxPrimitive.Root>,
  ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(function Checkbox({ className, ...props }, ref) {
  return (
    <CheckboxPrimitive.Root
      ref={ref}
      className={cn(
        "grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[5px] border border-line-strong bg-bg-elevated text-black transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron/30 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-saffron data-[state=checked]:bg-saffron",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator>
        <CheckIcon size={12} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
});

export function Switch({
  checked,
  onCheckedChange,
  disabled,
  label,
  className,
}: {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron/30 disabled:cursor-not-allowed disabled:opacity-50",
        checked ? "border-saffron bg-saffron/25" : "border-line-strong bg-bg-soft",
        className,
      )}
    >
      <span
        className={cn(
          "block h-4 w-4 rounded-full bg-ink transition-transform",
          checked ? "translate-x-[22px] rtl:-translate-x-[22px]" : "translate-x-1 rtl:-translate-x-1",
        )}
      />
    </button>
  );
}
