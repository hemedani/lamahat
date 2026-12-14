import type { Locale } from "@/i18n/routing";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.NEXT_PUBLIC_APP_URL ??
  "https://lamahat.ir";

/** Canonical site origin without a trailing slash. */
export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const SITE_NAME = "Lamahat";
export const AUTHOR_NAME = {
  fa: "سید امیرمسعود حسینی",
  en: "Seyyed Amir Masoud Hosseini",
  ar: "سيّد أمير مسعود حسيني",
} as const;

/**
 * Build a locale-aware pathname. Mirrors `localePrefix: "as-needed"`:
 * the default locale (`fa`) has no prefix, `en` and `ar` do.
 */
export function localePath(locale: Locale, path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === "fa") return normalized;
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

/** Absolute URL for metadata, JSON-LD, and sitemap entries. */
export function absoluteUrl(locale: Locale, path = "/"): string {
  return `${SITE_URL}${localePath(locale, path)}`;
}

export const SITE_DESCRIPTION: Record<Locale, string> = {
  fa: "رصدخانهٔ لمحات — وبلاگ شخصی سید امیرمسعود حسینی دربارهٔ قرآن، شعر فارسی، ریاضیات و الگوریتم، برنامه‌نویسی و فلسفهٔ نظری هوش مصنوعی.",
  en: "The Observatory of Glimpses — Seyyed Amir Masoud Hosseini's personal blog on the Quran, Persian poetry, mathematics and algorithms, programming, and the theoretical philosophy of AI.",
  ar: "مرصد اللمحات — مدوّنة سيّد أمير مسعود حسيني الشخصية في القرآن والشعر الفارسي والرياضيات والخوارزميات والبرمجة والفلسفة النظرية للذكاء الاصطناعي.",
};
