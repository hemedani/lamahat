import type { LocalizedText } from "@/lib/api";

/** Trim each locale and drop empty variants; undefined when nothing remains. */
export function normalizeLocalized(input: LocalizedText | undefined | null): LocalizedText | undefined {
  if (!input) return undefined;
  const result: LocalizedText = {};
  for (const locale of ["fa", "en", "ar"] as const) {
    const value = input[locale];
    if (typeof value !== "string") continue;
    const trimmed = value.trim();
    if (trimmed.length > 0) result[locale] = trimmed;
  }
  return Object.keys(result).length > 0 ? result : undefined;
}

export function normalizeOptionalString(value: string | undefined | null): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export function normalizeIdList(value: readonly string[] | undefined): string[] | undefined {
  if (!value) return undefined;
  const ids = value.map((id) => id.trim()).filter((id) => id.length > 0);
  return ids.length > 0 ? [...new Set(ids)] : undefined;
}

export function normalizeAmounts(value: readonly number[] | undefined): number[] | undefined {
  if (!value) return undefined;
  const amounts = value.filter((amount) => Number.isFinite(amount) && amount >= 0);
  return amounts.length > 0 ? amounts : undefined;
}
