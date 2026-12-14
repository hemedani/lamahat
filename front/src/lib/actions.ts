"use server";

import { AppApi, isApiRecord } from "./api";
import type {
  BlogCategoryDTO,
  BlogPostDTO,
  BlogTagDTO,
  DonationLinkDTO,
  LocalizedText,
} from "./api";

type ActionResult<T> =
  | { success: true; body: T }
  | { success: false; body: { message: string } };

function actionError(error: unknown): { success: false; body: { message: string } } {
  return {
    success: false,
    body: {
      message: error instanceof Error ? error.message : "The public content request failed",
    },
  };
}

function readString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim().length > 0
    ? value.trim()
    : undefined;
}

function readLocalizedText(value: unknown): LocalizedText {
  if (typeof value === "string") return { en: value };
  if (!isApiRecord(value)) return {};

  return {
    en: readString(value.en),
    fa: readString(value.fa),
    ar: readString(value.ar),
  };
}

function readCategory(value: unknown): BlogCategoryDTO | undefined {
  if (!isApiRecord(value)) return undefined;
  const name = readLocalizedText(value.name);
  if (!name.en && !name.fa && !name.ar) return undefined;

  return {
    _id: readString(value._id),
    slug: readString(value.slug),
    name,
  };
}

function readTag(value: unknown): BlogTagDTO | undefined {
  if (!isApiRecord(value)) return undefined;
  const name = readString(value.name);
  if (!name) return undefined;

  return {
    _id: readString(value._id),
    slug: readString(value.slug),
    name,
    color: readString(value.color),
    icon: readString(value.icon),
  };
}

function readBlogPost(value: unknown): BlogPostDTO | undefined {
  if (!isApiRecord(value)) return undefined;
  const slug = readString(value.slug);
  if (!slug) return undefined;

  const title = readLocalizedText(value.title);
  if (!title.en && !title.fa && !title.ar) return undefined;

  const tags = Array.isArray(value.tags)
    ? value.tags.map(readTag).filter((tag): tag is BlogTagDTO => tag !== undefined)
    : undefined;

  return {
    _id: readString(value._id),
    slug,
    title,
    summary: isApiRecord(value.summary) || typeof value.summary === "string"
      ? readLocalizedText(value.summary)
      : undefined,
    body: isApiRecord(value.body) || typeof value.body === "string"
      ? readLocalizedText(value.body)
      : undefined,
    coverImage: readString(value.coverImage),
    publishedAt: readString(value.publishedAt),
    category: readCategory(value.category),
    tags,
  };
}

function readDonationLink(value: unknown): DonationLinkDTO | undefined {
  if (!isApiRecord(value)) return undefined;
  const key = readString(value.key);
  const url = readString(value.url);
  if (!key || !url) return undefined;

  const title = readLocalizedText(value.title);
  const description = readLocalizedText(value.description);
  const ctaLabel = readLocalizedText(value.ctaLabel);
  const amountOptions = Array.isArray(value.amountOptions)
    ? value.amountOptions.filter(
      (amount): amount is number => typeof amount === "number" && Number.isFinite(amount),
    )
    : undefined;

  return {
    key,
    url,
    provider: readString(value.provider),
    title,
    description,
    ctaLabel: ctaLabel.en || ctaLabel.fa || ctaLabel.ar ? ctaLabel : undefined,
    amountOptions,
    order: typeof value.order === "number" ? value.order : undefined,
  };
}

/** Public blog archive read through the server-only Lesan channel. */
export async function getBlogPosts(limit = 6): Promise<ActionResult<BlogPostDTO[]>> {
  try {
    const response = await AppApi.blogPosts.gets({
      page: 1,
      limit: Math.max(1, Math.min(limit, 50)),
      status: "published",
    });
    const posts = Array.isArray(response)
      ? response.map(readBlogPost).filter((post): post is BlogPostDTO => post !== undefined)
      : [];
    return { success: true, body: posts };
  } catch (error: unknown) {
    return actionError(error);
  }
}

/** Public single-post read by the backend's unique slug index. */
export async function getBlogPostBySlug(
  slug: string,
): Promise<ActionResult<BlogPostDTO | null>> {
  try {
    const response = await AppApi.blogPosts.getBySlug(slug);
    return { success: true, body: readBlogPost(response) ?? null };
  } catch (error: unknown) {
    return actionError(error);
  }
}

/** Visible and active contribution channels, already ordered by the backend. */
export async function getDonationLinks(): Promise<ActionResult<DonationLinkDTO[]>> {
  try {
    const response = await AppApi.donationLinks.gets();
    const links = Array.isArray(response)
      ? response.map(readDonationLink).filter((link): link is DonationLinkDTO => link !== undefined)
      : [];
    return { success: true, body: links };
  } catch (error: unknown) {
    return actionError(error);
  }
}
