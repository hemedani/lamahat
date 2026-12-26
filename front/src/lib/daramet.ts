/**
 * Daramet donation gateway helpers — server-side only.
 *
 * Public API (verified against panel.daramet.com/developers docs + live key):
 *   base   https://daramet.com/api
 *   auth   Authorization: <api token>   (no Bearer prefix)
 *   GET    /v2/Total → { total_donates, total_amount_tomans }
 *
 * The public API is read-only (stats/donates); it cannot create a payment.
 * Direct payment with a preset amount uses Daramet's **WebIntent** link:
 *   https://daramet.com/<username>?webintent&donate=<toman>&message=<optional>
 * which opens the payment flow with the amount already filled in. Amounts in
 * the `donate` parameter are in **Toman** (the stats API is also Toman).
 */

export const DARAMET_USERNAME = "lamahat";
export const DARAMET_PAGE_URL = `https://daramet.com/${DARAMET_USERNAME}`;
const DARAMET_API_BASE = "https://daramet.com/api";
const REQUEST_TIMEOUT_MS = 4000;
const STATS_REVALIDATE_SECONDS = 300;

/** Prefix for a WebIntent link; append the amount in Toman. */
export const DARAMET_WEBINTENT_PREFIX = `${DARAMET_PAGE_URL}?webintent&donate=`;

/** Preset donation amounts in Toman, shown as one-click direct-payment links. */
export const DARAMET_DEFAULT_AMOUNTS = [50_000, 100_000, 200_000, 500_000] as const;

/** Lowest custom amount accepted by the custom-amount form (Toman). */
export const DARAMET_MIN_AMOUNT = 10_000;

export interface DarametStats {
  /** Number of completed donations. */
  count: number;
  /** Total donated amount in Toman. */
  totalTomans: number;
}

/**
 * Build a Daramet URL. With an amount, returns a WebIntent link that opens the
 * payment flow with that amount (Toman) pre-filled; without one, the public
 * page. `message` is optional and prefilled as the donation message.
 */
export function darametDonateHref(amount?: number, message?: string): string {
  if (amount === undefined) return DARAMET_PAGE_URL;
  const parts = [`donate=${Math.trunc(amount)}`];
  const trimmed = message?.trim();
  if (trimmed) parts.push(`message=${encodeURIComponent(trimmed)}`);
  return `${DARAMET_PAGE_URL}?webintent&${parts.join("&")}`;
}

/** Parse the `/v2/Total` payload defensively (empty arrays are returned at zero). */
export function parseDarametStats(data: unknown): DarametStats | null {
  if (!data || typeof data !== "object") return null;
  const record = data as Record<string, unknown>;

  const rawTotal = record.total_amount_tomans;
  const total = typeof rawTotal === "number" ? rawTotal : Number(rawTotal);
  if (!Number.isFinite(total) || total < 0) return null;

  const rawCount = record.total_donates;
  const count = Array.isArray(rawCount)
    ? rawCount.length
    : typeof rawCount === "number"
      ? rawCount
      : Number(rawCount);

  return {
    totalTomans: Math.trunc(total),
    count: Number.isFinite(count) && count > 0 ? Math.trunc(count) : 0,
  };
}

/**
 * Fetch live donation totals for the support page. Returns null when the API
 * key is not configured, the request fails, or the payload is malformed —
 * callers hide the stats block in that case.
 */
export async function fetchDarametStats(): Promise<DarametStats | null> {
  const token = process.env.DARAMET_API_KEY?.trim();
  if (!token) return null;

  try {
    const response = await fetch(`${DARAMET_API_BASE}/v2/Total`, {
      headers: { Authorization: token, Accept: "application/json" },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      next: { revalidate: STATS_REVALIDATE_SECONDS },
    });
    if (!response.ok) return null;
    const data: unknown = await response.json();
    return parseDarametStats(data);
  } catch (error: unknown) {
    if (process.env.NODE_ENV !== "test") {
      console.warn(
        "[lamahat] daramet stats unavailable:",
        error instanceof Error ? error.message : error,
      );
    }
    return null;
  }
}
