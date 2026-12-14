import type { Locale } from "@/i18n/routing";
import type { BlogPostDTO, LocalizedText } from "@/lib/api";

/** Return the best available copy for the active locale, without losing content. */
export function localize(
  value: LocalizedText | undefined,
  locale: Locale,
): string {
  if (!value) return "";
  const candidates = [locale, "en", "fa", "ar"] as const;
  for (const language of candidates) {
    const candidate = value[language]?.trim();
    if (candidate) return candidate;
  }
  return "";
}

export function postTopic(post: BlogPostDTO, locale: Locale, fallback: string): string {
  const category = localize(post.category?.name, locale);
  if (category) return category;
  const firstTag = post.tags?.[0]?.name?.trim();
  return firstTag || fallback;
}

export function postSearchText(post: BlogPostDTO, locale: Locale): string {
  return [
    localize(post.title, locale),
    localize(post.summary, locale),
    localize(post.category?.name, locale),
    ...(post.tags?.map((tag) => tag.name) ?? []),
  ].join(" ").toLocaleLowerCase(locale);
}

export function estimateReadingMinutes(text: string): number {
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 220));
}

export function formatPublishedDate(value: string | undefined, locale: Locale): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(date);
}

/**
 * Uploaded covers are served through a same-origin route so browser code never
 * reaches the backend host and arbitrary remote URLs cannot become SSRF inputs.
 */
export function postCoverSource(value: string | undefined): string | undefined {
  if (!value) return undefined;

  let path = value.trim();
  if (!path) return undefined;

  if (/^https?:\/\//i.test(path)) {
    try {
      const url = new URL(path);
      const isLamahatHost = url.hostname === "lamahat.ir" || url.hostname.endsWith(".lamahat.ir");
      if (!isLamahatHost || !url.pathname.startsWith("/uploads/")) return undefined;
      path = url.pathname.slice(1);
    } catch {
      return undefined;
    }
  } else {
    path = path.replace(/^\/+/, "");
  }

  const segments = path.split("/");
  if (
    segments[0] !== "uploads" ||
    segments.length < 2 ||
    segments.some((segment) => !segment || segment === "." || segment === "..")
  ) {
    return undefined;
  }

  return `/api/image-proxy?path=${encodeURIComponent(segments.join("/"))}`;
}
