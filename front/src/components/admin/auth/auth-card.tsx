import type { ReactNode } from "react";

export function AuthCard({
  title,
  description,
  children,
  footer,
}: {
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="admin-auth-card">
      <div className="mb-6 flex flex-col gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-saffron">
          Lamahat · لمحات
        </span>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">{title}</h1>
        {description ? <p className="text-sm leading-6 text-muted">{description}</p> : null}
      </div>
      {children}
      {footer ? <div className="mt-6 border-t border-line pt-4 text-xs text-muted">{footer}</div> : null}
    </div>
  );
}
