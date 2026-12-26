"use server";

import { AppApi, type BackendLocale, type BlogPostDTO, type DonationLinkDTO } from "./api";
import { fetchDarametStats, type DarametStats } from "./daramet";
import { pickLocalized } from "@/content/orbits";
import type { Locale } from "@/i18n/routing";
import type { LocalizedText, SupportLink } from "@/types/content";

/**
 * Server Actions — the ONLY bridge between the Next.js app and the Lesan API.
 * Client components never call the backend directly; pages call these actions.
 * Every action catches transport/validation errors so a backend outage degrades
 * gracefully instead of crashing the render tree.
 */

const FALLBACK_LINKS: Record<Locale, SupportLink[]> = {
  fa: [
    {
      key: "github-sponsors",
      url: "https://github.com/sponsors/hemedani",
      provider: "github",
      title: "حمایت از طریق GitHub",
      description: "حمایت ماهانه از نوشتن و توسعهٔ آزاد — لسان، hearPath و دیگر پروژه‌ها.",
      ctaLabel: "حامی شوید",
    },
    {
      key: "lesan-github",
      url: "https://github.com/MiaadTeam/lesan",
      provider: "github",
      title: "استار دادن به لسان",
      description: "لسان توی بنچمارک‌های ما سریعترین و امنترین وب‌سرور جهان شده، اگه تو هم توسعه دهنده‌ای یه نگاهی به پروژه بنداز، بهش استار بده و توی توسعه کمکون کن.",
      ctaLabel: "در GitHub ببینید",
    },
  ],
  en: [
    {
      key: "github-sponsors",
      url: "https://github.com/sponsors/hemedani",
      provider: "github",
      title: "Sponsor on GitHub",
      description: "Monthly support for writing and free software — Lesan, hearPath, and the rest.",
      ctaLabel: "Become a sponsor",
    },
    {
      key: "lesan-github",
      url: "https://github.com/MiaadTeam/lesan",
      provider: "github",
      title: "Give Lesan a star",
      description: "In our benchmarks, Lesan has become the fastest and safest web server in the world. If you're a developer too, take a look at the project, give it a star, and help us build it.",
      ctaLabel: "View on GitHub",
    },
  ],
  ar: [
    {
      key: "github-sponsors",
      url: "https://github.com/sponsors/hemedani",
      provider: "github",
      title: "الرعاية عبر GitHub",
      description: "دعم شهري للكتابة والبرمجيات الحرّة — لسان وhearPath وغيرهما.",
      ctaLabel: "كن راعيًا",
    },
    {
      key: "lesan-github",
      url: "https://github.com/MiaadTeam/lesan",
      provider: "github",
      title: "خلّي لسان ياخد نجمة",
      description: "لسان صار ببنشماركاتنا أسرع وأأمن سيرفر ويب بالعالم؛ إذا كنت مطوّر كمان، خد نظرة ع المشروع، أعطه نجمة، وساعدنا نطوّره.",
      ctaLabel: "شاهد على GitHub",
    },
  ],
};

/** Public list of published glimpses. Empty array when backend is unavailable. */
export async function getPublishedGlimpses(): Promise<BlogPostDTO[]> {
  try {
    const rows = await AppApi.blogPosts.gets({
      status: "published",
      page: 1,
      limit: 50,
      sortBy: "publishedAt",
      sortOrder: "desc",
    });
    return Array.isArray(rows) ? rows : [];
  } catch (error: unknown) {
    if (process.env.NODE_ENV !== "test") {
      console.warn(
        "[lamahat] blogPost.gets unavailable — using curated fallback:",
        error instanceof Error ? error.message : error,
      );
    }
    return [];
  }
}

/** Per-locale featured post from the backend; null when unset or unavailable. */
export async function getHeroPost(locale: BackendLocale): Promise<BlogPostDTO | null> {
  try {
    const row = await AppApi.blogPosts.getHero({ locale, fallback: false });
    return row ?? null;
  } catch (error: unknown) {
    if (process.env.NODE_ENV !== "test") {
      console.warn(
        "[lamahat] blogPost.getHero unavailable — falling back to latest:",
        error instanceof Error ? error.message : error,
      );
    }
    return null;
  }
}

/** Single published glimpse by slug. Null when missing, draft, or unreachable. */
export async function getGlimpseBySlug(slug: string): Promise<BlogPostDTO | null> {
  try {
    const row = await AppApi.blogPosts.getBySlug(slug);
    if (!row || typeof row !== "object") return null;
    // Defence in depth: the backend filters drafts, the action checks again.
    if (row.status && row.status !== "published") return null;
    return row;
  } catch (error: unknown) {
    if (process.env.NODE_ENV !== "test") {
      console.warn(
        "[lamahat] blogPost.getBySlug unavailable — using curated fallback:",
        error instanceof Error ? error.message : error,
      );
    }
    return null;
  }
}

/** Contribution links for `/support`, localized; falls back to GitHub links. */
export async function getDonationLinks(locale: Locale): Promise<SupportLink[]> {
  try {
    const rows = await AppApi.donationLinks.gets({ page: 1, limit: 50 });
    const mapped = (Array.isArray(rows) ? rows : [])
      // The dedicated Daramet gateway panel covers Daramet; keep cards for other providers.
      .filter(
        (link: DonationLinkDTO) =>
          link &&
          typeof link.url === "string" &&
          link.url.length > 0 &&
          link.provider?.toLowerCase() !== "daramet",
      )
      .map((link: DonationLinkDTO) => ({
        key: link.key,
        url: link.url,
        provider: link.provider,
        title: pickLocalized(link.title as LocalizedText | undefined, locale),
        description: pickLocalized(link.description as LocalizedText | undefined, locale),
        ctaLabel: pickLocalized(link.ctaLabel as LocalizedText | undefined, locale),
      }));
    return mapped.length > 0 ? mapped : FALLBACK_LINKS[locale];
  } catch (error: unknown) {
    if (process.env.NODE_ENV !== "test") {
      console.warn(
        "[lamahat] donationLink.gets unavailable — using fallback links:",
        error instanceof Error ? error.message : error,
      );
    }
    return FALLBACK_LINKS[locale];
  }
}

/**
 * Live Daramet donation totals for `/support`, read server-side with
 * `DARAMET_API_KEY` (never exposed to the client). Null when the key is
 * missing or the API is unreachable, so the page simply hides the stats block.
 */
export async function getDarametStats(): Promise<DarametStats | null> {
  try {
    return await fetchDarametStats();
  } catch (error: unknown) {
    if (process.env.NODE_ENV !== "test") {
      console.warn(
        "[lamahat] daramet stats unavailable:",
        error instanceof Error ? error.message : error,
      );
    }
    return null;
  }
}
