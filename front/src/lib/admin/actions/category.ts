"use server";

import {
  CATEGORY_PROJECTION,
  lesanAct,
  type BackendCategoryDTO,
  type LocalizedText,
} from "@/lib/api";
import { normalizeLocalized, normalizeOptionalString } from "@/lib/admin/normalize";
import {
  errorCode,
  fail,
  ok,
  revalidateAdmin,
  staffToken,
  type ActionResult,
} from "./helpers";

export interface CategoryListSet {
  page?: number;
  limit?: number;
  skip?: number;
  search?: string;
  sortBy?: "createdAt" | "updatedAt" | "name" | "_id";
  sortOrder?: "asc" | "desc";
}

export interface CategoryInput {
  name: LocalizedText;
  description?: LocalizedText;
  slug?: string;
}

const UNAUTHORIZED = "unauthorized";

export async function getAdminCategories(
  set: CategoryListSet = {},
): Promise<ActionResult<BackendCategoryDTO[]>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    const rows = await lesanAct<BackendCategoryDTO[]>(
      "category",
      "gets",
      {
        set: {
          page: 1,
          limit: 200,
          sortBy: "name",
          sortOrder: "asc",
          ...set,
        },
        get: CATEGORY_PROJECTION,
      },
      { token, fresh: true },
    );
    return ok(Array.isArray(rows) ? rows : []);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function getAdminCategory(
  id: string,
): Promise<ActionResult<BackendCategoryDTO | null>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    const row = await lesanAct<BackendCategoryDTO | null>(
      "category",
      "get",
      { set: { _id: id }, get: CATEGORY_PROJECTION },
      { token, fresh: true },
    );
    return ok(row ?? null);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function addCategory(
  input: CategoryInput,
): Promise<ActionResult<BackendCategoryDTO>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  const name = normalizeLocalized(input.name);
  if (!name) return fail("generic");
  const description = normalizeLocalized(input.description);
  const slug = normalizeOptionalString(input.slug);

  try {
    const row = await lesanAct<BackendCategoryDTO>(
      "category",
      "add",
      {
        set: {
          name,
          ...(description ? { description } : {}),
          ...(slug ? { slug } : {}),
        },
        get: CATEGORY_PROJECTION,
      },
      { token, fresh: true },
    );
    revalidateAdmin();
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function updateCategory(
  id: string,
  input: Partial<CategoryInput>,
): Promise<ActionResult<BackendCategoryDTO>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  const set: Record<string, unknown> = { _id: id };
  const name = normalizeLocalized(input.name);
  const description = normalizeLocalized(input.description);
  const slug = normalizeOptionalString(input.slug);
  if (name) set.name = name;
  if (description) set.description = description;
  if (slug) set.slug = slug;

  try {
    const row = await lesanAct<BackendCategoryDTO>(
      "category",
      "update",
      { set, get: CATEGORY_PROJECTION },
      { token, fresh: true },
    );
    revalidateAdmin();
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function removeCategory(id: string): Promise<ActionResult<unknown>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    const row = await lesanAct<unknown>(
      "category",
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

export async function countAdminCategories(search?: string): Promise<ActionResult<number>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    const total = await lesanAct<number>(
      "category",
      "count",
      { set: search ? { search } : {} },
      { token, fresh: true },
    );
    return ok(typeof total === "number" ? total : 0);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}
