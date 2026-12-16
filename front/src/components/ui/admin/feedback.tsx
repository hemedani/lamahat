import type { ReactNode } from "react";
import { AlertIcon, LoaderIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { Button } from "./button";

export function Spinner({
  className,
  label,
  loadingLabel = "Loading",
}: {
  className?: string;
  label?: string;
  loadingLabel?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-sm text-muted", className)} role="status">
      <LoaderIcon size={16} className="animate-spin" />
      {label ? <span>{label}</span> : <span className="sr-only">{loadingLabel}</span>}
    </span>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-lg bg-surface", className)} aria-hidden />;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line-strong bg-bg-elevated/60 px-6 py-14 text-center",
        className,
      )}
    >
      {icon ? <span className="text-faint">{icon}</span> : null}
      <p className="text-sm font-semibold text-ink">{title}</p>
      {description ? <p className="max-w-sm text-xs leading-6 text-muted">{description}</p> : null}
      {action ? <div className="mt-1">{action}</div> : null}
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
  retryLabel,
  className,
}: {
  message: ReactNode;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-start gap-3 rounded-2xl border border-rose/40 bg-rose/5 px-4 py-3 text-sm text-rose",
        className,
      )}
      role="alert"
    >
      <span className="flex items-center gap-2">
        <AlertIcon size={16} />
        {message}
      </span>
      {onRetry ? (
        <Button variant="ghost" size="sm" onClick={onRetry} className="text-rose">
          {retryLabel ?? "Retry"}
        </Button>
      ) : null}
    </div>
  );
}
