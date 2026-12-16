import type { LocalizedText } from "@/lib/api";
import type { Locale } from "@/i18n/routing";

/** Resolve localized content for the active locale, then fa/en/ar fallbacks. */
export function localizedValue(value: LocalizedText | undefined, locale: Locale): string {
  if (!value) return "";
  const order: Locale[] = [locale, "fa", "en", "ar"];
  for (const key of order) {
    const text = value[key];
    if (typeof text === "string" && text.trim().length > 0) return text;
  }
  return "";
}

export function formatDate(value: string | undefined, locale: Locale): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : locale === "ar" ? "ar" : "en", {
    dateStyle: "medium",
  }).format(date);
}
