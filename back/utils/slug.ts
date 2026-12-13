/**
 * URL slug. Keeps Unicode letters/digits (Persian/Arabic slugs are valid),
 * collapses whitespace to hyphens, strips Arabic diacritics, trims edges.
 */
export const slugify = (input: string): string =>
  input
    .trim()
    .toLowerCase()
    .replace(/[ً-ٰٟ]/g, "") // Arabic tashkeel / superscript alef
    .replace(/[\u200c]/g, "-") // Persian ZWNJ → hyphen
    .replace(/\s+/g, "-")
    .replace(/[^\p{L}\p{N}-]+/gu, "")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "");
