import { defineRouting } from "next-intl/routing";

/**
 * i18n routing config for Lamahat.
 * Locales: English, Persian (default), Arabic. fa/ar render RTL, en renders LTR.
 */
export const routing = defineRouting({
  locales: ["en", "fa", "ar"],
  defaultLocale: "fa",
  localePrefix: "as-needed",
  // Serve the root path in Persian even when the browser's Accept-Language
  // prefers English. Without this, next-intl redirects `/` to `/en` for such
  // visitors, making the site appear to default to English. Persian-first is
  // the product intent; visitors can still switch via the language menu.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];

/** RTL locales — used to compute the document `dir`. */
export const rtlLocales: readonly Locale[] = ["fa", "ar"];

export function dirFor(locale: Locale): "rtl" | "ltr" {
  return rtlLocales.includes(locale) ? "rtl" : "ltr";
}
