import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * Locale negotiation proxy (Next.js 16 renamed `middleware` → `proxy`).
 * Runs before rendering under `src/proxy.ts`.
 */
export default createMiddleware(routing);

export const config = {
  // Match all paths except API, static assets, and Next internals.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
