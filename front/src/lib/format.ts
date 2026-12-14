import type { Locale } from "@/i18n/routing";

const INTL_LOCALE: Record<Locale, string> = {
  fa: "fa-IR",
  en: "en-GB",
  ar: "ar",
};

/** Format an ISO date in the active locale (Jalali for `fa`, Gregorian otherwise). */
export function formatDate(iso: string, locale: Locale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  try {
    return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    }).format(date);
  } catch {
    return iso.slice(0, 10);
  }
}

/** Format a date as a long, editorial line (e.g. "14 December 2026"). */
export function formatLongDate(iso: string, locale: Locale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  try {
    return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }).format(date);
  } catch {
    return iso.slice(0, 10);
  }
}

/** Zero-padded index, e.g. 3 → "03". */
export function padIndex(value: number): string {
  return String(value).padStart(2, "0");
}

/** Locale-aware digit formatting for small counts. */
export function formatNumber(value: number, locale: Locale): string {
  try {
    return new Intl.NumberFormat(INTL_LOCALE[locale]).format(value);
  } catch {
    return String(value);
  }
}

/** Human label for a locale in its own language. */
export const LOCALE_LABELS: Record<Locale, { native: string; short: string; dir: "rtl" | "ltr" }> = {
  fa: { native: "فارسی", short: "فا", dir: "rtl" },
  en: { native: "English", short: "EN", dir: "ltr" },
  ar: { native: "العربية", short: "عر", dir: "rtl" },
};
