"use server";

import {
  USER_PROJECTION,
  lesanAct,
  type BackendUserDTO,
} from "@/lib/api";
import { adminFeatures } from "@/lib/admin/flags";
import { normalizeOptionalString } from "@/lib/admin/normalize";
import {
  adminToken,
  errorCode,
  fail,
  ok,
  type ActionResult,
} from "./helpers";

export interface AdminUserListSet {
  page?: number;
  limit?: number;
  search?: string;
  role?: "user" | "author" | "admin";
  status?: "active" | "suspended" | "deleted";
}

export interface AdminUserPage {
  rows: BackendUserDTO[];
  total: number;
}

export interface AdminUserInput {
  displayName?: string;
  role?: "user" | "author" | "admin";
  status?: "active" | "suspended" | "deleted";
}

const UNAUTHORIZED = "unauthorized";
const UNSUPPORTED = "featureUnavailable";

export async function getAdminUsers(
  set: AdminUserListSet = {},
): Promise<ActionResult<AdminUserPage>> {
  if (!adminFeatures.users) return fail(UNSUPPORTED);
  const token = await adminToken();
  if (!token) return fail(UNAUTHORIZED);

  const page = Math.max(1, Math.trunc(set.page ?? 1));
  const limit = Math.max(1, Math.min(100, Math.trunc(set.limit ?? 20)));
  const search = normalizeOptionalString(set.search);
  const filter = {
    ...(search ? { search } : {}),
    ...(set.role ? { role: set.role } : {}),
    ...(set.status ? { status: set.status } : {}),
  };

  try {
    const [rows, total] = await Promise.all([
      lesanAct<BackendUserDTO[]>(
        "user",
        "gets",
        { set: { ...filter, page, limit }, get: USER_PROJECTION },
        { token, fresh: true },
      ),
      lesanAct<number>(
        "user",
        "count",
        { set: filter },
        { token, fresh: true },
      ),
    ]);
    return ok({
      rows: Array.isArray(rows) ? rows : [],
      total: typeof total === "number" ? total : 0,
    });
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function updateAdminUser(
  id: string,
  input: AdminUserInput,
): Promise<ActionResult<BackendUserDTO>> {
  if (!adminFeatures.users) return fail(UNSUPPORTED);
  const token = await adminToken();
  if (!token) return fail(UNAUTHORIZED);

  const set: Record<string, unknown> = { _id: id };
  const displayName = normalizeOptionalString(input.displayName);
  if (displayName) set.displayName = displayName;
  if (input.role) set.role = input.role;
  if (input.status) set.status = input.status;

  try {
    const row = await lesanAct<BackendUserDTO>(
      "user",
      "update",
      { set, get: USER_PROJECTION },
      { token, fresh: true },
    );
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export interface CreateAdminUserInput {
  email: string;
  password: string;
  displayName?: string;
  role?: "user" | "author" | "admin";
}

export async function createAdminUser(
  input: CreateAdminUserInput,
): Promise<ActionResult<BackendUserDTO>> {
  if (!adminFeatures.users) return fail(UNSUPPORTED);
  const token = await adminToken();
  if (!token) return fail(UNAUTHORIZED);

  const email = normalizeOptionalString(input.email);
  const password = input.password;
  const displayName = normalizeOptionalString(input.displayName);
  if (!email || !password) return fail("generic");

  try {
    const row = await lesanAct<BackendUserDTO>(
      "user",
      "create",
      {
        set: {
          email,
          password,
          ...(displayName ? { displayName } : {}),
          ...(input.role ? { role: input.role } : {}),
        },
        get: USER_PROJECTION,
      },
      { token, fresh: true },
    );
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function resetAdminUserPassword(
  id: string,
  password: string,
): Promise<ActionResult<{ _id: string }>> {
  if (!adminFeatures.users) return fail(UNSUPPORTED);
  const token = await adminToken();
  if (!token) return fail(UNAUTHORIZED);
  if (!password) return fail("generic");

  try {
    const row = await lesanAct<{ _id: string }>(
      "user",
      "setPassword",
      { set: { _id: id, password }, get: { _id: 1 } },
      { token, fresh: true },
    );
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function removeAdminUser(id: string): Promise<ActionResult<{ _id: string; status: string }>> {
  if (!adminFeatures.users) return fail(UNSUPPORTED);
  const token = await adminToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    const row = await lesanAct<{ _id: string; status: string }>(
      "user",
      "remove",
      { set: { _id: id }, get: { _id: 1, status: 1 } },
      { token, fresh: true },
    );
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}
