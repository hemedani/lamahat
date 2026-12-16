import "server-only";

import { cookies } from "next/headers";
import { cache } from "react";
import { redirect } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { lesanAct } from "@/lib/api";
import { isAdmin, isStaff, type SessionUser } from "./roles";

export const TOKEN_COOKIE = "token";
export const TOKEN_MAX_AGE = 60 * 60 * 24 * 90;

const SESSION_PROJECTION = {
  _id: 1,
  email: 1,
  displayName: 1,
  role: 1,
  status: 1,
};

export interface Session {
  user: SessionUser;
  token: string;
}

/**
 * Resolve the cookie token to a user. Transport failures and non-active
 * accounts are treated as logged out — the panel never half-authenticates.
 */
export const getSession = cache(async (): Promise<Session | null> => {
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  if (!token) return null;

  try {
    const user = await lesanAct<SessionUser>(
      "user",
      "getMe",
      { set: {}, get: SESSION_PROJECTION },
      { token, fresh: true },
    );
    if (!user || typeof user !== "object") return null;
    if (user.status !== "active") return null;
    return { user, token };
  } catch {
    return null;
  }
});

/** next-intl's redirect is not typed as `never`; wrap so control flow narrows. */
function redirectNow(href: string, locale: Locale): never {
  redirect({ href, locale });
  throw new Error("unreachable: redirect did not throw");
}

export async function requireStaff(locale: Locale, nextPath?: string): Promise<Session> {
  const session = await getSession();
  if (!session) {
    const query = nextPath ? `?next=${encodeURIComponent(nextPath)}` : "";
    redirectNow(`/admin/login${query}`, locale);
  }
  if (!isStaff(session.user.role)) {
    redirectNow("/admin?denied=1", locale);
  }
  return session;
}

export async function requireAdmin(locale: Locale, nextPath?: string): Promise<Session> {
  const session = await requireStaff(locale, nextPath);
  if (!isAdmin(session.user.role)) {
    redirectNow("/admin?denied=1", locale);
  }
  return session;
}

export async function setSessionCookie(token: string): Promise<void> {
  (await cookies()).set({
    name: TOKEN_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: TOKEN_MAX_AGE,
  });
}

export async function clearSessionCookie(): Promise<void> {
  (await cookies()).delete(TOKEN_COOKIE);
}

export { isAdmin, isStaff };
