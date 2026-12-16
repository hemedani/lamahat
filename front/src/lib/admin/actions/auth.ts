"use server";

import { lesanAct } from "@/lib/api";
import { clearSessionCookie, setSessionCookie } from "@/lib/admin/session";
import { isActiveUser, isStaff, type SessionUser } from "@/lib/admin/roles";

export type AuthResult =
  | { success: true }
  | { success: false; body: { message: string } };

interface AuthPayload {
  token?: string;
  user?: SessionUser;
}

const USER_PROJECTION = {
  _id: 1,
  email: 1,
  displayName: 1,
  role: 1,
  status: 1,
};

const ERROR_CODES: Record<string, string> = {
  "email or password is incorrect": "invalidCredentials",
  "account is suspended": "suspended",
  "account is deleted": "deleted",
  "an admin already exists": "adminExists",
  "email does not look valid": "invalidEmail",
  "password must be at least 8 characters": "passwordShort",
  "email already exists": "emailExists",
  "no active user": "unauthorized",
};

function toCode(error: unknown): string {
  if (!(error instanceof Error)) return "generic";
  return ERROR_CODES[error.message] ?? "generic";
}

function fail(code: string): AuthResult {
  return { success: false, body: { message: code } };
}

function isUsableUser(user: SessionUser | undefined): user is SessionUser {
  return Boolean(user) && isActiveUser(user) && isStaff(user?.role);
}

export async function login(input: { email: string; password: string }): Promise<AuthResult> {
  const email = input.email?.trim() ?? "";
  const password = input.password ?? "";
  if (!email || !password) return fail("invalidCredentials");

  try {
    const payload = await lesanAct<AuthPayload>(
      "user",
      "login",
      {
        set: { email, password },
        get: { token: 1, user: USER_PROJECTION },
      },
      { fresh: true },
    );
    if (!payload || typeof payload.token !== "string" || payload.token.length === 0) {
      return fail("invalidCredentials");
    }
    if (!isUsableUser(payload.user)) return fail("forbidden");

    await setSessionCookie(payload.token);
    return { success: true };
  } catch (error: unknown) {
    return fail(toCode(error));
  }
}

export async function logout(): Promise<AuthResult> {
  try {
    await clearSessionCookie();
    return { success: true };
  } catch {
    return fail("generic");
  }
}

export async function setupFirstAdmin(input: {
  email: string;
  password: string;
  displayName?: string;
}): Promise<AuthResult> {
  const email = input.email?.trim() ?? "";
  const password = input.password ?? "";
  const displayName = input.displayName?.trim();

  if (!email) return fail("invalidEmail");
  if (password.length < 8) return fail("passwordShort");

  try {
    const payload = await lesanAct<AuthPayload>(
      "user",
      "createFirstAdmin",
      {
        set: {
          email,
          password,
          ...(displayName ? { displayName } : {}),
        },
        get: { user: USER_PROJECTION },
      },
      { fresh: true },
    );
    if (!payload || typeof payload.token !== "string" || payload.token.length === 0) {
      return fail("generic");
    }
    if (!isUsableUser(payload.user)) return fail("forbidden");

    await setSessionCookie(payload.token);
    return { success: true };
  } catch (error: unknown) {
    return fail(toCode(error));
  }
}
