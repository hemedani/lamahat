import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold leading-5",
  {
    variants: {
      variant: {
        neutral: "border-line-strong bg-surface text-ink-soft",
        success: "border-turquoise/40 bg-turquoise/10 text-turquoise",
        warning: "border-saffron/40 bg-saffron/10 text-saffron",
        danger: "border-rose/40 bg-rose/10 text-rose",
        info: "border-sky/40 bg-sky/10 text-sky",
        outline: "border-line-strong text-muted",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

export type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
