"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { ArrowUpRightOrnamentIcon } from "@/components/support/SupportIcons";
import type { Locale } from "@/i18n/routing";

interface DarametCustomAmountProps {
  label: string;
  placeholder: string;
  cta: string;
  hint: string;
  unit: string;
  /** Prefix ending in `donate=`; the sanitized amount is appended. */
  hrefPrefix: string;
  minAmount: number;
  locale: Locale;
}

const INTL_LOCALE: Record<Locale, string> = {
  fa: "fa-IR",
  en: "en-GB",
  ar: "ar",
};

/** Convert Persian/Arabic-Indic digits to Latin and keep digits only. */
function sanitizeAmount(value: string): string {
  return value
    .replace(/[\u06F0-\u06F9]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[\u0660-\u0669]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[^\d]/g, "")
    .replace(/^0+/, "")
    .slice(0, 9);
}

/**
 * Custom-amount form for the Daramet gateway panel. Submitting navigates
 * straight to Daramet's WebIntent payment flow with the chosen amount (Toman),
 * matching the preset amount links.
 */
export function DarametCustomAmount({
  label,
  placeholder,
  cta,
  hint,
  unit,
  hrefPrefix,
  minAmount,
  locale,
}: DarametCustomAmountProps) {
  const inputId = useId();
  const hintId = useId();
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [raw, setRaw] = useState("");

  const amount = raw.length > 0 ? Number(raw) : 0;
  const valid = Number.isFinite(amount) && amount >= minAmount;
  const target = valid ? `${hrefPrefix}${amount}` : undefined;

  let formatted = "";
  if (valid) {
    try {
      formatted = new Intl.NumberFormat(INTL_LOCALE[locale]).format(amount);
    } catch {
      formatted = String(amount);
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!target) return;
    /* External payment flow on daramet.com — navigate like the preset links. */
    linkRef.current?.click();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-5 rounded-2xl border border-line bg-surface p-4 sm:p-5"
    >
      <a
        ref={linkRef}
        href={target}
        target="_blank"
        rel="noopener noreferrer"
        className="sr-only"
        aria-hidden="true"
        tabIndex={-1}
      >
        Daramet
      </a>
      <label htmlFor={inputId} className="block text-[0.84rem] font-medium text-muted">
        {label}
      </label>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex h-12 flex-1 items-center gap-2 rounded-full border border-line bg-bg-elevated px-5 transition-colors duration-300 focus-within:border-[color:var(--orbit)]">
          <input
            id={inputId}
            value={raw}
            onChange={(event) => setRaw(sanitizeAmount(event.target.value))}
            dir="ltr"
            inputMode="numeric"
            autoComplete="off"
            placeholder={placeholder}
            aria-describedby={hintId}
            className="min-w-0 flex-1 bg-transparent text-start font-mono text-[0.95rem] font-medium tabular-nums text-ink outline-none placeholder:text-faint"
          />
          <span className="shrink-0 text-[0.78rem] font-medium text-faint">{unit}</span>
        </div>

        <button
          type="submit"
          disabled={!valid}
          className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[color:var(--orbit)] px-6 text-sm font-semibold text-[color:var(--bg)] transition-all duration-300 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:brightness-100"
        >
          {cta}
          <ArrowUpRightOrnamentIcon size={15} className="support-arrow" />
        </button>
      </div>

      <p
        id={hintId}
        aria-live="polite"
        className="mt-2.5 text-[0.8rem] leading-[var(--lead-body)] text-faint"
      >
        {valid ? `${formatted} ${unit}` : hint}
      </p>
    </form>
  );
}
