"use server";

import {
  POST_ADMIN_PROJECTION,
  lesanAct,
  type BackendLocale,
  type BlogPostDTO,
  type BlogPostsSet,
  type LocalizedText,
} from "@/lib/api";
import { normalizeIdList, normalizeLocalized, normalizeOptionalString } from "@/lib/admin/normalize";
import {
  errorCode,
  fail,
  ok,
  revalidateAdmin,
  staffToken,
  type ActionResult,
} from "./helpers";

export type AdminPostStatus = "all" | "draft" | "published";

export interface AdminPostListSet {
  page?: number;
  limit?: number;
  status?: AdminPostStatus;
  search?: string;
  categoryId?: string;
  tagIds?: string[];
  selected_language?: BackendLocale;
  heroLocale?: BackendLocale;
  sortBy?: "createdAt" | "updatedAt" | "publishedAt" | "relevance";
  sortOrder?: "asc" | "desc";
}

export interface AdminPostPage {
  rows: BlogPostDTO[];
  total: number;
}

export interface PostInput {
  title: LocalizedText;
  body: LocalizedText;
  summary?: LocalizedText;
  slug?: string;
  selected_language?: BackendLocale;
  status?: "draft" | "published";
  coverImage?: string;
  publishedAt?: string;
  categoryId?: string;
  tagIds?: string[];
}

const UNAUTHORIZED = "unauthorized";

function filters(set: AdminPostListSet): BlogPostsSet {
  const search = normalizeOptionalString(set.search);
  const categoryId = normalizeOptionalString(set.categoryId);
  const tagIds = normalizeIdList(set.tagIds);
  return {
    ...(search ? { search } : {}),
    ...(categoryId ? { categoryId } : {}),
    ...(tagIds ? { tagIds } : {}),
    ...(set.selected_language ? { selected_language: set.selected_language } : {}),
    ...(set.heroLocale ? { heroLocale: set.heroLocale } : {}),
  };
}

async function fetchPosts(token: string, set: BlogPostsSet): Promise<BlogPostDTO[]> {
  const rows = await lesanAct<BlogPostDTO[]>(
    "blogPost",
    "gets",
    { set, get: POST_ADMIN_PROJECTION },
    { token, fresh: true },
  );
  return Array.isArray(rows) ? rows : [];
}

async function countPosts(token: string, set: BlogPostsSet): Promise<number> {
  const total = await lesanAct<number>(
    "blogPost",
    "count",
    { set },
    { token, fresh: true },
  );
  return typeof total === "number" ? total : 0;
}

export async function getAdminPosts(
  set: AdminPostListSet = {},
): Promise<ActionResult<AdminPostPage>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  const page = Math.max(1, Math.trunc(set.page ?? 1));
  const limit = Math.max(1, Math.min(100, Math.trunc(set.limit ?? 20)));
  const status = set.status ?? "all";
  const base = filters(set);

  try {
    const query: BlogPostsSet = { ...base, status, page, limit };
    const [rows, total] = await Promise.all([
      fetchPosts(token, query),
      countPosts(token, { ...base, status }),
    ]);
    return ok({ rows, total });
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function countAdminPosts(
  set: AdminPostListSet = {},
): Promise<ActionResult<number>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    return ok(await countPosts(token, { ...filters(set), status: set.status ?? "all" }));
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function getAdminPost(id: string): Promise<ActionResult<BlogPostDTO | null>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    const row = await lesanAct<BlogPostDTO | null>(
      "blogPost",
      "get",
      { set: { _id: id }, get: POST_ADMIN_PROJECTION },
      { token, fresh: true },
    );
    return ok(row ?? null);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function getAdminPostBySlug(
  slug: string,
): Promise<ActionResult<BlogPostDTO | null>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    const row = await lesanAct<BlogPostDTO | null>(
      "blogPost",
      "getBySlug",
      { set: { slug }, get: POST_ADMIN_PROJECTION },
      { token, fresh: true },
    );
    return ok(row ?? null);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function addPost(input: PostInput): Promise<ActionResult<BlogPostDTO>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  const title = normalizeLocalized(input.title);
  const body = normalizeLocalized(input.body);
  if (!title || !body) return fail("generic");

  const summary = normalizeLocalized(input.summary);
  const slug = normalizeOptionalString(input.slug);
  const coverImage = normalizeOptionalString(input.coverImage);
  const categoryId = normalizeOptionalString(input.categoryId);
  const tagIds = normalizeIdList(input.tagIds);

  try {
    const row = await lesanAct<BlogPostDTO>(
      "blogPost",
      "add",
      {
        set: {
          title,
          body,
          ...(summary ? { summary } : {}),
          ...(slug ? { slug } : {}),
          ...(coverImage ? { coverImage } : {}),
          ...(categoryId ? { categoryId } : {}),
          ...(tagIds ? { tagIds } : {}),
          ...(input.selected_language ? { selected_language: input.selected_language } : {}),
          ...(input.status ? { status: input.status } : {}),
          ...(input.publishedAt ? { publishedAt: input.publishedAt } : {}),
        },
        get: POST_ADMIN_PROJECTION,
      },
      { token, fresh: true },
    );
    revalidateAdmin();
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function updatePost(
  id: string,
  input: Partial<PostInput>,
): Promise<ActionResult<BlogPostDTO>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  const set: Record<string, unknown> = { _id: id };
  const title = normalizeLocalized(input.title);
  const body = normalizeLocalized(input.body);
  const summary = normalizeLocalized(input.summary);
  const slug = normalizeOptionalString(input.slug);
  const coverImage = normalizeOptionalString(input.coverImage);
  if (title) set.title = title;
  if (body) set.body = body;
  if (summary) set.summary = summary;
  if (slug) set.slug = slug;
  if (coverImage) set.coverImage = coverImage;
  if (input.selected_language) set.selected_language = input.selected_language;
  if (input.status) set.status = input.status;
  if (input.publishedAt) set.publishedAt = input.publishedAt;

  try {
    const row = await lesanAct<BlogPostDTO>(
      "blogPost",
      "update",
      { set, get: POST_ADMIN_PROJECTION },
      { token, fresh: true },
    );
    revalidateAdmin();
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export interface UpdatePostRelationsInput {
  categoryId?: string;
  removeCategory?: boolean;
  tagIds?: string[];
}

export async function updatePostRelations(
  id: string,
  input: UpdatePostRelationsInput,
): Promise<ActionResult<BlogPostDTO>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  const categoryId = normalizeOptionalString(input.categoryId);
  const tagIds = input.tagIds === undefined ? undefined : normalizeIdList(input.tagIds) ?? [];

  try {
    const row = await lesanAct<BlogPostDTO>(
      "blogPost",
      "updateRelations",
      {
        set: {
          _id: id,
          ...(categoryId ? { categoryId } : {}),
          ...(input.removeCategory ? { removeCategory: true } : {}),
          ...(tagIds ? { tagIds } : {}),
        },
        get: POST_ADMIN_PROJECTION,
      },
      { token, fresh: true },
    );
    revalidateAdmin();
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function publishPost(id: string): Promise<ActionResult<BlogPostDTO>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    const row = await lesanAct<BlogPostDTO>(
      "blogPost",
      "publish",
      { set: { _id: id }, get: POST_ADMIN_PROJECTION },
      { token, fresh: true },
    );
    revalidateAdmin();
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function unpublishPost(id: string): Promise<ActionResult<BlogPostDTO>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    const row = await lesanAct<BlogPostDTO>(
      "blogPost",
      "unpublish",
      { set: { _id: id }, get: POST_ADMIN_PROJECTION },
      { token, fresh: true },
    );
    revalidateAdmin();
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function removePost(id: string): Promise<ActionResult<unknown>> {
  const token = await staffToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    const row = await lesanAct<unknown>(
      "blogPost",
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
