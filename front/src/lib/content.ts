import { cache } from "react";
import { getGlimpseBySlug, getHeroPost, getPublishedGlimpses } from "@/lib/actions";
import type { BlogPostDTO, BackendLocale, BackendTagDTO } from "@/lib/api";
import { GLIMPSE_SOURCES } from "@/content/glimpses";
import { orbitFor, resolveLocalized } from "@/content/orbits";
import { readingTime } from "@/lib/markdown";
import { formatDate } from "@/lib/format";
import type { Locale } from "@/i18n/routing";
import type {
  AtlasGlimpse,
  Glimpse,
  GlimpseSource,
  GlimpseTag,
  LocalizedText,
} from "@/types/content";

/**
 * Server-side content repository.
 *
 * Priority:
 *   1. Published posts from the Lesan backend (via Server Actions).
 *   2. Curated local glimpses when the backend is down or has no posts.
 */

function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "fa" || value === "ar";
}

function humanizeSlug(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function stripMarkdown(body: string): string {
  return body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/:::[a-z]+[^\n]*/g, " ")
    .replace(/:::/g, " ")
    .replace(/[#>*_`~\-[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function excerptFrom(body: string, length = 170): string {
  const plain = stripMarkdown(body);
  if (plain.length <= length) return plain;
  return `${plain.slice(0, length).trimEnd()}…`;
}

function normalizeTags(tags: BackendTagDTO[] | undefined): GlimpseTag[] {
  if (!Array.isArray(tags)) return [];
  const seen = new Set<string>();
  const result: GlimpseTag[] = [];
  for (const raw of tags) {
    if (!raw || typeof raw !== "object") continue;
    const name = typeof raw.name === "string" ? raw.name.trim() : "";
    const slug = typeof raw.slug === "string" && raw.slug.trim().length > 0
      ? raw.slug.trim()
      : name.toLowerCase().replace(/\s+/g, "-");
    if (!slug || seen.has(slug)) continue;
    seen.add(slug);
    result.push({
      slug,
      name: name || slug,
      color: typeof raw.color === "string" ? raw.color : undefined,
    });
  }
  return result;
}

/** Resolve a curated source for one locale. */
export function resolveSource(source: GlimpseSource, locale: Locale): Glimpse {
  const title = resolveLocalized(source.title, locale, source.selectedLanguage);
  const summary = resolveLocalized(source.summary, locale, source.selectedLanguage);
  const body = resolveLocalized(source.body, locale, source.selectedLanguage);
  return {
    slug: source.slug,
    selectedLanguage: source.selectedLanguage,
    title: title.value || humanizeSlug(source.slug),
    summary: summary.value || excerptFrom(body.value),
    body: body.value,
    publishedAt: source.publishedAt,
    readingMinutes: readingTime(body.value),
    orbit: orbitFor(source.orbit),
    tags: source.tags,
    coverImage: source.coverImage,
    isTranslated: body.translated,
  };
}

/** Map a backend blogPost DTO into the view model. Returns null if unusable. */
/** Featured glimpse for a locale, mapped from the backend hero; null when unset. */
export async function getFeaturedGlimpse(locale: Locale): Promise<Glimpse | null> {
  const dto = await getHeroPost(locale);
  return dto ? mapBackendPost(dto, locale) : null;
}

export function mapBackendPost(dto: BlogPostDTO, locale: Locale): Glimpse | null {
  if (!dto || typeof dto !== "object") return null;
  const slug = typeof dto.slug === "string" ? dto.slug.trim() : "";
  if (!slug) return null;

  const selectedLanguage: Locale = isLocale(dto.selected_language)
    ? dto.selected_language
    : "fa";
  const titleBag = (dto.title ?? {}) as LocalizedText;
  const summaryBag = (dto.summary ?? {}) as LocalizedText;
  const bodyBag = (dto.body ?? {}) as LocalizedText;

  const title = resolveLocalized(titleBag, locale, selectedLanguage);
  const summary = resolveLocalized(summaryBag, locale, selectedLanguage);
  const body = resolveLocalized(bodyBag, locale, selectedLanguage);

  if (!title.value && !body.value) return null;

  const publishedAt =
    typeof dto.publishedAt === "string" && dto.publishedAt.length > 0
      ? dto.publishedAt
      : typeof dto.createdAt === "string" && dto.createdAt.length > 0
        ? dto.createdAt
        : new Date(0).toISOString();

  const categorySlug =
    dto.category && typeof dto.category === "object" && typeof dto.category.slug === "string"
      ? dto.category.slug
      : undefined;

  return {
    slug,
    selectedLanguage,
    title: title.value || humanizeSlug(slug),
    summary: summary.value || excerptFrom(body.value),
    body: body.value,
    publishedAt,
    updatedAt: typeof dto.updatedAt === "string" ? dto.updatedAt : undefined,
    readingMinutes: readingTime(body.value),
    orbit: orbitFor(categorySlug),
    tags: normalizeTags(dto.tags),
    coverImage: typeof dto.coverImage === "string" ? dto.coverImage : undefined,
    heroLocales: Array.isArray(dto.heroLocales) ? dto.heroLocales : undefined,
    isTranslated: body.translated,
  };
}

function sortByDateDesc(glimpses: Glimpse[]): Glimpse[] {
  return [...glimpses].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

/** Curated fallback resolved for a locale, newest first. */
export function localGlimpses(locale: Locale): Glimpse[] {
  return sortByDateDesc(GLIMPSE_SOURCES.map((source) => resolveSource(source, locale)));
}

/** All glimpses for the active locale (backend first, curated fallback). */
export const getGlimpses = cache(async (locale: Locale): Promise<Glimpse[]> => {
  const remote = await getPublishedGlimpses();
  if (remote.length > 0) {
    const mapped = remote
      .map((dto) => mapBackendPost(dto, locale))
      .filter((item): item is Glimpse => item !== null);
    if (mapped.length > 0) return sortByDateDesc(mapped);
  }
  return localGlimpses(locale);
});

/** Single glimpse by slug; null when neither backend nor fallback has it. */
export const getGlimpse = cache(
  async (locale: Locale, slug: string): Promise<Glimpse | null> => {
    const remote = await getGlimpseBySlug(slug);
    if (remote) {
      const mapped = mapBackendPost(remote, locale);
      if (mapped) return mapped;
    }
    const source = GLIMPSE_SOURCES.find((item) => item.slug === slug);
    return source ? resolveSource(source, locale) : null;
  },
);

/** Slugs known locally — used by `generateStaticParams`. */
export function getLocalSlugs(): string[] {
  return GLIMPSE_SOURCES.map((source) => source.slug);
}

/** Compact serializable list for the Atlas client component. */
export function toAtlasGlimpses(glimpses: Glimpse[], locale: Locale): AtlasGlimpse[] {
  return glimpses.map((glimpse, index) => ({
    slug: glimpse.slug,
    title: glimpse.title,
    summary: glimpse.summary,
    orbitSlug: glimpse.orbit.slug,
    tags: glimpse.tags,
    readingMinutes: glimpse.readingMinutes,
    dateLabel: formatDate(glimpse.publishedAt, locale),
    index: index + 1,
  }));
}

/** Previous / next glimpses in publication order. */
export function getAdjacentGlimpses(
  glimpses: Glimpse[],
  slug: string,
): { previous: Glimpse | null; next: Glimpse | null } {
  const index = glimpses.findIndex((item) => item.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? glimpses[index - 1] : null,
    next: index < glimpses.length - 1 ? glimpses[index + 1] : null,
  };
}

/** Related glimpses: shared tags weigh most, then same orbit, then recency. */
export function getRelatedGlimpses(
  glimpses: Glimpse[],
  current: Glimpse,
  limit = 3,
): Glimpse[] {
  const currentTags = new Set(current.tags.map((tag) => tag.slug));
  return glimpses
    .filter((item) => item.slug !== current.slug)
    .map((item) => {
      const shared = item.tags.filter((tag) => currentTags.has(tag.slug)).length;
      const sameOrbit = item.orbit.slug === current.orbit.slug ? 1 : 0;
      const recency = new Date(item.publishedAt).getTime() / 1e15;
      return { item, score: shared * 3 + sameOrbit * 1.5 + recency };
    })
    .filter((entry) => entry.score > 1.6 || entry.item.orbit.slug === current.orbit.slug)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.item);
}

/** Locale-safe backend language label helper. */
export function asBackendLocale(locale: Locale): BackendLocale {
  return locale;
}
