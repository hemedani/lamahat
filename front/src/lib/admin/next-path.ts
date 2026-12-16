/**
 * Only allow same-origin, absolute paths as post-login destinations.
 * Rejects protocol-relative (`//evil`), schemes (`https:`), and empty values.
 */
export function safeAdminNext(value: unknown, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const candidate = value.trim();
  if (!candidate.startsWith("/")) return fallback;
  if (candidate.startsWith("//")) return fallback;
  if (candidate.includes("\\")) return fallback;
  if (/^\/[a-zA-Z][a-zA-Z0-9+.-]*:/.test(candidate)) return fallback;
  return candidate;
}
