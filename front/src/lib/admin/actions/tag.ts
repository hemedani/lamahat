"use server";

import { TAG_PROJECTION, lesanAct, type BackendTagDTO } from "@/lib/api";
import { normalizeOptionalString } from "@/lib/admin/normalize";
import {
  errorCode,
  fail,
  ok,
  revalidateAdmin,
  staffToken,
  type ActionResult,
} from "./helpers";

export interface TagListSet {
  page?: number;
  limit?: number;
  skip?: number;
  search?: string;
  sortBy?: "createdAt" | "updatedAt" | "name" | "_id";
  sortOrder?: "asc" | "desc";
}

export interface TagInput {
  name: string;
  color?: string;
  icon?: string;
  slug?: string;
}

const UNAUTHORIZED = "unauthorized";

export async function getAdminTags(set: TagListSet = {}): Promise<ActionResult<BackendTagDTO[]>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    const rows = await lesanAct<BackendTagDTO[]>(
      "tag",
      "gets",
      {
        set: { page: 1, limit: 200, sortBy: "name", sortOrder: "asc", ...set },
        get: TAG_PROJECTION,
      },
      { token, fresh: true },
    );
    return ok(Array.isArray(rows) ? rows : []);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function addTag(input: TagInput): Promise<ActionResult<BackendTagDTO>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  const name = input.name?.trim();
  if (!name) return fail("generic");
  const color = normalizeOptionalString(input.color);
  const icon = normalizeOptionalString(input.icon);
  const slug = normalizeOptionalString(input.slug);

  try {
    const row = await lesanAct<BackendTagDTO>(
      "tag",
      "add",
      {
        set: {
          name,
          ...(color ? { color } : {}),
          ...(icon ? { icon } : {}),
          ...(slug ? { slug } : {}),
        },
        get: TAG_PROJECTION,
      },
      { token, fresh: true },
    );
    revalidateAdmin();
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function updateTag(
  id: string,
  input: Partial<TagInput>,
): Promise<ActionResult<BackendTagDTO>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  const set: Record<string, unknown> = { _id: id };
  const name = input.name?.trim();
  const color = normalizeOptionalString(input.color);
  const icon = normalizeOptionalString(input.icon);
  const slug = normalizeOptionalString(input.slug);
  if (name) set.name = name;
  if (color) set.color = color;
  if (icon) set.icon = icon;
  if (slug) set.slug = slug;

  try {
    const row = await lesanAct<BackendTagDTO>(
      "tag",
      "update",
      { set, get: TAG_PROJECTION },
      { token, fresh: true },
    );
    revalidateAdmin();
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function removeTag(id: string): Promise<ActionResult<unknown>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    const row = await lesanAct<unknown>(
      "tag",
      "remove",
      { set: { _id: id } },
      { token, fresh: true },
    );
    revalidateAdmin();
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function countAdminTags(search?: string): Promise<ActionResult<number>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    const total = await lesanAct<number>(
      "tag",
      "count",
      { set: search ? { search } : {} },
      { token, fresh: true },
    );
    return ok(typeof total === "number" ? total : 0);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}
