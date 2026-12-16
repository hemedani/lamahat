/**
 * lib/api.ts — AppApi: the single, typed backend channel for Lamahat.
 *
 * ⚠️ Server-side ONLY. Import this from `"use server"` action modules
 * (see src/lib/actions.ts). NEVER call it from a client component.
 *
 * Verified Lesan 0.2.4 transport:
 *   POST {base}/lesan
 *   body    { service: "main", model, act, details: { set, get } }
 *   success { success: true, body: ... }
 *   error   { success: false, body: { message } }  (HTTP 501)
 * Auth token travels in the `token` header with NO `Bearer` prefix.
 */

const BASE_URL =
  process.env.LESAN_API_INTERNAL_URL ??
  process.env.LESAN_API_URL ??
  "http://127.0.0.1:1410";

const REQUEST_TIMEOUT_MS = 6000;

export interface LesanEnvelope<T> {
  success: boolean;
  body: T | { message?: string } | null;
}

export interface LocalizedText {
  en?: string;
  fa?: string;
  ar?: string;
}

export type BackendLocale = "en" | "fa" | "ar";

export interface BackendCategoryDTO {
  _id?: string;
  slug?: string;
  name?: LocalizedText;
  description?: LocalizedText;
  createdAt?: string;
  updatedAt?: string;
}

export interface BackendTagDTO {
  _id?: string;
  slug?: string;
  name?: string;
  color?: string;
  icon?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface BlogPostDTO {
  _id?: string;
  slug?: string;
  selected_language?: BackendLocale;
  status?: "draft" | "published";
  title?: LocalizedText;
  summary?: LocalizedText;
  body?: LocalizedText;
  coverImage?: string;
  heroLocales?: BackendLocale[];
  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
  category?: BackendCategoryDTO;
  tags?: BackendTagDTO[];
}

export interface BackendUserDTO {
  _id?: string;
  email?: string;
  displayName?: string;
  role?: "user" | "author" | "admin";
  status?: "active" | "suspended" | "deleted";
  lastLoginAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DonationLinkDTO {
  _id?: string;
  key: string;
  url: string;
  provider?: string;
  amountOptions?: number[];
  title: LocalizedText;
  description: LocalizedText;
  ctaLabel?: LocalizedText;
  visible?: boolean;
  active?: boolean;
  order?: number;
}

export interface BlogPostProjection {
  _id?: 0 | 1;
  slug?: 0 | 1;
  selected_language?: 0 | 1;
  status?: 0 | 1;
  title?: 0 | 1;
  summary?: 0 | 1;
  body?: 0 | 1;
  coverImage?: 0 | 1;
  heroLocales?: 0 | 1;
  publishedAt?: 0 | 1;
  createdAt?: 0 | 1;
  updatedAt?: 0 | 1;
  category?: { slug?: 0 | 1; name?: 0 | 1; description?: 0 | 1 };
  tags?: { slug?: 0 | 1; name?: 0 | 1; color?: 0 | 1 };
}

export interface BlogPostsSet {
  page?: number;
  limit?: number;
  skip?: number;
  search?: string;
  status?: "draft" | "published" | "all";
  categoryId?: string;
  tagIds?: string[];
  selected_language?: BackendLocale;
  heroLocale?: BackendLocale;
  sortBy?: "createdAt" | "updatedAt" | "publishedAt" | "relevance";
  sortOrder?: "asc" | "desc";
}

export interface DonationLinksSet {
  page?: number;
  limit?: number;
  skip?: number;
  visible?: boolean;
  active?: boolean;
  all?: boolean;
}

interface LesanRequestDetails {
  set: object;
  get?: object;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function errorMessageFrom(body: unknown, fallback: string): string {
  if (isRecord(body) && typeof body.message === "string" && body.message.length > 0) {
    return body.message;
  }
  return fallback;
}

/**
 * Perform a typed Lesan act request (server-side only).
 */
export async function lesanAct<TResponse>(
  model: string,
  act: string,
  details: LesanRequestDetails,
  options?: { token?: string; fresh?: boolean },
): Promise<TResponse> {
  let response: Response;
  try {
    response = await fetch(`${BASE_URL}/lesan`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(options?.token ? { token: options.token } : {}),
      },
      body: JSON.stringify({
        service: "main",
        model,
        act,
        details,
      }),
      // Public reads keep a short ISR window; admin reads/mutations bypass it.
      cache: options?.fresh ? "no-store" : undefined,
      next: options?.fresh ? { revalidate: 0 } : { revalidate: 60 },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (error: unknown) {
    const reason = error instanceof Error ? error.message : "network error";
    throw new Error(`Lesan ${model}.${act} unreachable: ${reason}`);
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`Lesan ${model}.${act} returned a non-JSON response (${response.status})`);
  }

  if (!isRecord(payload)) {
    throw new Error(`Lesan ${model}.${act} returned an unexpected payload`);
  }

  const envelope = payload as unknown as LesanEnvelope<TResponse>;
  if (!response.ok || envelope.success !== true) {
    throw new Error(
      errorMessageFrom(envelope.body, `Lesan ${model}.${act} failed (${response.status})`),
    );
  }

  return envelope.body as TResponse;
}

/** Default projections — explicit, nested relations (never empty `{}`). */
export const POST_LIST_PROJECTION: BlogPostProjection = {
  slug: 1,
  selected_language: 1,
  status: 1,
  title: 1,
  summary: 1,
  coverImage: 1,
  publishedAt: 1,
  createdAt: 1,
  updatedAt: 1,
  category: { slug: 1, name: 1, description: 1 },
  tags: { slug: 1, name: 1, color: 1 },
};

export const POST_DETAIL_PROJECTION: BlogPostProjection = {
  ...POST_LIST_PROJECTION,
  body: 1,
};

/** Admin lists need the hero flags and timestamps; never `{}`. */
export const POST_ADMIN_PROJECTION: BlogPostProjection = {
  ...POST_DETAIL_PROJECTION,
  heroLocales: 1,
};

export const USER_PROJECTION: Record<string, 0 | 1> = {
  _id: 1,
  email: 1,
  displayName: 1,
  role: 1,
  status: 1,
  lastLoginAt: 1,
  createdAt: 1,
  updatedAt: 1,
};

export const CATEGORY_PROJECTION: Record<string, 0 | 1> = {
  slug: 1,
  name: 1,
  description: 1,
  createdAt: 1,
  updatedAt: 1,
};

export const TAG_PROJECTION: Record<string, 0 | 1> = {
  slug: 1,
  name: 1,
  color: 1,
  icon: 1,
  createdAt: 1,
  updatedAt: 1,
};

export const DONATION_LINK_PROJECTION: Record<string, 0 | 1> = {
  key: 1,
  url: 1,
  provider: 1,
  amountOptions: 1,
  title: 1,
  description: 1,
  ctaLabel: 1,
  order: 1,
};

/** Admin lists need visibility flags; public reads hide them via the defaults. */
export const DONATION_LINK_ADMIN_PROJECTION: Record<string, 0 | 1> = {
  ...DONATION_LINK_PROJECTION,
  visible: 1,
  active: 1,
};

export const AppApi = {
  donationLinks: {
    gets: (set: DonationLinksSet = {}) =>
      lesanAct<DonationLinkDTO[]>("donationLink", "gets", {
        set: { ...set },
        get: DONATION_LINK_PROJECTION,
      }),
  },
  blogPosts: {
    gets: (set: BlogPostsSet = {}) =>
      lesanAct<BlogPostDTO[]>("blogPost", "gets", {
        set: { ...set },
        get: POST_DETAIL_PROJECTION as unknown as Record<string, unknown>,
      }),
    getBySlug: (slug: string) =>
      lesanAct<BlogPostDTO | null>("blogPost", "getBySlug", {
        set: { slug },
        get: POST_DETAIL_PROJECTION as unknown as Record<string, unknown>,
      }),
    getHero: (set: { locale: BackendLocale; fallback?: boolean }) =>
      lesanAct<BlogPostDTO | null>("blogPost", "getHero", {
        set: { ...set },
        get: POST_DETAIL_PROJECTION as unknown as Record<string, unknown>,
      }),
  },
};
