import type { Locale } from "@/i18n/routing";

export type { Locale };

/** Localized text bag stored on backend documents. */
export interface LocalizedText {
  en?: string;
  fa?: string;
  ar?: string;
}

/** The six orbits of the observatory. */
export type OrbitSlug =
  | "philosophy"
  | "ai"
  | "mathematics"
  | "programming"
  | "quran"
  | "poetry";

/** A small glyph identifier rendered by `OrbitGlyph`. */
export type OrbitGlyph =
  | "shamse"
  | "reed"
  | "compass"
  | "lamp"
  | "braces"
  | "scale";

export interface Orbit {
  slug: OrbitSlug;
  /** Roman numeral used as the orbit's issue mark. */
  numeral: string;
  /** CSS custom property holding the accent colour, e.g. `--orbit-quran`. */
  accentVar: string;
  glyph: OrbitGlyph;
  name: LocalizedText;
  /** One-line descriptor used on cards and filters. */
  short: LocalizedText;
  /** Longer description used on the Atlas. */
  description: LocalizedText;
}

export interface GlimpseTag {
  slug: string;
  name: string;
  color?: string;
}

/** Fully resolved, locale-ready view model used by pages and components. */
export interface Glimpse {
  slug: string;
  selectedLanguage: Locale;
  title: string;
  summary: string;
  body: string;
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  orbit: Orbit;
  tags: GlimpseTag[];
  coverImage?: string;
  heroLocales?: ("en" | "fa" | "ar")[];
  /** True when the resolved body is a fallback to another language. */
  isTranslated: boolean;
}

/** Raw editorial source before locale resolution. */
export interface GlimpseSource {
  slug: string;
  selectedLanguage: Locale;
  title: LocalizedText;
  summary: LocalizedText;
  body: LocalizedText;
  publishedAt: string;
  orbit: OrbitSlug;
  tags: GlimpseTag[];
  coverImage?: string;
}

/** Resolved contribution link shown on `/support`. */
export interface SupportLink {
  key: string;
  url: string;
  provider?: string;
  title: string;
  description: string;
  ctaLabel: string;
}

/** Compact serializable shape passed to client components. */
export interface AtlasGlimpse {
  slug: string;
  title: string;
  summary: string;
  orbitSlug: OrbitSlug;
  tags: GlimpseTag[];
  readingMinutes: number;
  dateLabel: string;
  index: number;
}
