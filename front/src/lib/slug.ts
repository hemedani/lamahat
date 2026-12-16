/**
 * URL slug — mirrors `back/utils/slug.ts` so the editor previews exactly what
 * the backend will generate. Keeps Unicode letters/digits (Persian/Arabic
 * slugs are valid), collapses whitespace to hyphens, strips Arabic diacritics.
 */
export function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[ً-ٰٟ]/g, "")
    .replace(/\u200c/g, "-")
    .replace(/\s+/g, "-")
    .replace(/[^\p{L}\p{N}-]+/gu, "")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "");
}
