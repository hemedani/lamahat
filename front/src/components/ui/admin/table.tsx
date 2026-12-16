import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function TableWrap({ className, children }: { className?: string; children: ComponentProps<"div">["children"] }) {
  return (
    <div className={cn("overflow-x-auto rounded-2xl border border-line bg-bg-elevated", className)}>
      {children}
    </div>
  );
}

export function Table({ className, ...props }: ComponentProps<"table">) {
  return <table className={cn("admin-table w-full min-w-[640px] text-start text-sm", className)} {...props} />;
}

export function THead({ className, ...props }: ComponentProps<"thead">) {
  return <thead className={cn("border-b border-line", className)} {...props} />;
}

export function TBody({ className, ...props }: ComponentProps<"tbody">) {
  return <tbody className={cn("divide-y divide-line", className)} {...props} />;
}

export function TR({ className, ...props }: ComponentProps<"tr">) {
  return <tr className={cn("transition hover:bg-bg-soft/60", className)} {...props} />;
}

export function TH({ className, ...props }: ComponentProps<"th">) {
  return (
    <th
      className={cn("px-4 py-3 text-start text-[11px] font-semibold uppercase tracking-[0.12em] text-muted", className)}
      {...props}
    />
  );
}

export function TD({ className, ...props }: ComponentProps<"td">) {
  return <td className={cn("px-4 py-3 align-middle text-ink-soft", className)} {...props} />;
}
