import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * Locale negotiation proxy (Next.js 16 renamed `middleware` → `proxy`).
 * Runs before rendering under `src/proxy.ts`.
 *
 * Locale detection is disabled in `i18n/routing.ts` (`localeDetection: false`) so
 * the root path is always served in Persian regardless of the visitor's
 * `Accept-Language` header — see that file for the rationale.
 */
export default createMiddleware(routing);

export const config = {
  // Match all paths except API, static assets, and Next internals.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
