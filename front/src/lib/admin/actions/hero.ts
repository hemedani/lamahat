"use server";

import { POST_ADMIN_PROJECTION, lesanAct, type BackendLocale, type BlogPostDTO } from "@/lib/api";
import { adminFeatures } from "@/lib/admin/flags";
import { adminToken, errorCode, fail, ok, revalidateAdmin, type ActionResult } from "./helpers";

const UNAUTHORIZED = "unauthorized";
const UNSUPPORTED = "featureUnavailable";

/**
 * Public hero read; exposed as an action so screens stay on the Server Action channel.
 * `fallback: false` returns null when no post is featured for the locale.
 */
export async function getHero(
  locale: BackendLocale,
  fallback = false,
): Promise<ActionResult<BlogPostDTO | null>> {
  if (!adminFeatures.hero) return fail(UNSUPPORTED);

  try {
    const row = await lesanAct<BlogPostDTO | null>(
      "blogPost",
      "getHero",
      { set: { locale, fallback }, get: POST_ADMIN_PROJECTION },
      { fresh: true },
    );
    return ok(row ?? null);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

/** Admin-only; `blogPostId: null` clears the hero for that locale. */
export async function setHero(
  locale: BackendLocale,
  blogPostId: string | null,
): Promise<ActionResult<BlogPostDTO | null>> {
  if (!adminFeatures.hero) return fail(UNSUPPORTED);
  const token = await adminToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    const row = await lesanAct<BlogPostDTO | null>(
      "blogPost",
      "setHero",
      {
        set: { locale, ...(blogPostId ? { blogPostId } : {}) },
        get: POST_ADMIN_PROJECTION,
      },
      { token, fresh: true },
    );
    revalidateAdmin();
    return ok(row ?? null);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function clearHero(locale: BackendLocale): Promise<ActionResult<BlogPostDTO | null>> {
  return setHero(locale, null);
}
