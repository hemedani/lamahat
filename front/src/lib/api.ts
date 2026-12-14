/**
 * AppApi is the server-side transport used by Server Actions only.
 * Public frontend reads use Lesan's POST /lesan envelope; client components
 * never call the backend directly.
 */

const BASE_URL = (
  process.env.LESAN_API_INTERNAL_URL ??
  process.env.LESAN_API_URL ??
  "http://backend:1410"
).replace(/\/+$/, "");

type Projection = {
  [field: string]: number | Projection;
};

type ActDetails = {
  set: Record<string, unknown>;
  get: Projection;
};

export interface LocalizedText {
  en?: string;
  fa?: string;
  ar?: string;
}

export interface BlogCategoryDTO {
  _id?: string;
  slug?: string;
  name: LocalizedText;
}

export interface BlogTagDTO {
  _id?: string;
  slug?: string;
  name: string;
  color?: string;
  icon?: string;
}

export interface BlogPostDTO {
  _id?: string;
  slug: string;
  title: LocalizedText;
  summary?: LocalizedText;
  body?: LocalizedText;
  coverImage?: string;
  publishedAt?: string;
  category?: BlogCategoryDTO;
  tags?: BlogTagDTO[];
}

export interface DonationLinkDTO {
  key: string;
  url: string;
  provider?: string;
  title: LocalizedText;
  description: LocalizedText;
  ctaLabel?: LocalizedText;
  amountOptions?: number[];
  order?: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function sendAct(
  model: "blogPost" | "donationLink",
  actName: "gets" | "getBySlug",
  details: ActDetails,
): Promise<unknown> {
  const response = await fetch(`${BASE_URL}/lesan`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ service: "main", model, act: actName, details }),
    cache: "no-store",
  });

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`AppApi ${model}.${actName} returned an unreadable response`);
  }

  if (!isRecord(payload)) {
    throw new Error(`AppApi ${model}.${actName} returned an invalid response`);
  }

  if (!response.ok || payload.success !== true) {
    const body = isRecord(payload.body) ? payload.body : undefined;
    const message = body && typeof body.message === "string"
      ? body.message
      : `AppApi ${model}.${actName} failed: ${response.status}`;
    throw new Error(message);
  }

  return payload.body;
}

const blogPostProjection: Projection = {
  _id: 1,
  slug: 1,
  title: 1,
  summary: 1,
  body: 1,
  coverImage: 1,
  publishedAt: 1,
  category: { _id: 1, slug: 1, name: 1 },
  tags: { _id: 1, slug: 1, name: 1, color: 1, icon: 1 },
};

const donationLinkProjection: Projection = {
  key: 1,
  url: 1,
  provider: 1,
  amountOptions: 1,
  title: 1,
  description: 1,
  ctaLabel: 1,
  order: 1,
};

export const AppApi = {
  blogPosts: {
    gets: (set: Record<string, unknown>) =>
      sendAct("blogPost", "gets", { set, get: blogPostProjection }),
    getBySlug: (slug: string) =>
      sendAct("blogPost", "getBySlug", {
        set: { slug },
        get: blogPostProjection,
      }),
  },
  donationLinks: {
    gets: () =>
      sendAct("donationLink", "gets", {
        set: { page: 1, limit: 50, visible: true, active: true },
        get: donationLinkProjection,
      }),
  },
};

export function isApiRecord(value: unknown): value is Record<string, unknown> {
  return isRecord(value);
}
