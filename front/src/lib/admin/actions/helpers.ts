import "server-only";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/admin/session";
import { isAdmin, isStaff } from "@/lib/admin/roles";
import { backendErrorCode } from "@/lib/admin/errors";

export type ActionResult<T> =
  | { success: true; body: T }
  | { success: false; body: { message: string } };

export function ok<T>(body: T): ActionResult<T> {
  return { success: true, body };
}

export function fail(code: string): { success: false; body: { message: string } } {
  return { success: false, body: { message: code } };
}

export function errorCode(error: unknown): string {
  return backendErrorCode(error);
}

/** Token for author/admin actions, or null (never redirects inside an action). */
export async function staffToken(): Promise<string | null> {
  const session = await getSession();
  if (!session || !isStaff(session.user.role)) return null;
  return session.token;
}

export async function adminToken(): Promise<string | null> {
  const session = await getSession();
  if (!session || !isAdmin(session.user.role)) return null;
  return session.token;
}

/** Admin mutations may touch any locale; invalidate the whole app tree. */
export function revalidateAdmin(): void {
  revalidatePath("/", "layout");
}
