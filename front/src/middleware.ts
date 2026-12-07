import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * Locale negotiation middleware. Runs before rendering under `src/middleware.ts`.
 */
export default createMiddleware(routing);

export const config = {
  // Match all paths except API, static assets, and Next internals.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
