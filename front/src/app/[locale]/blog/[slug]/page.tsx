import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { GLIMPSE_SOURCES } from "@/content/glimpses";
import { getAdjacentGlimpses, getGlimpses, getGlimpse, getRelatedGlimpses } from "@/lib/content";
import { formatLongDate, formatNumber, LOCALE_LABELS, padIndex } from "@/lib/format";
import { extractHeadings } from "@/lib/markdown";
import { absoluteUrl, AUTHOR_NAME, SITE_NAME, SITE_URL } from "@/lib/site";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { GlimpseCard } from "@/components/blog/GlimpseCard";
import { OrbitBadge } from "@/components/blog/OrbitBadge";
import { ReadingRail } from "@/components/blog/ReadingRail";
import { Sigil } from "@/components/blog/Sigil";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon, ClockIcon, GlobeIcon, SparkIcon } from "@/components/ui/icons";

interface ArticlePageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export const revalidate = 300;

export function generateStaticParams(): Array<{ locale: Locale; slug: string }> {
  return routing.locales.flatMap((locale) =>
    GLIMPSE_SOURCES.map((source) => ({ locale, slug: source.slug })),
  );
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const typedLocale = locale as Locale;
  const glimpse = await getGlimpse(typedLocale, slug);
  if (!glimpse) return {};

  const prefix = typedLocale === "fa" ? "" : `/${typedLocale}`;
  const path = `${prefix}/blog/${slug}`;
  return {
    title: glimpse.title,
    description: glimpse.summary,
    keywords: glimpse.tags.map((tag) => tag.name),
    authors: [{ name: AUTHOR_NAME[typedLocale] }],
    alternates: {
      canonical: path,
      languages: {
        fa: `/blog/${slug}`,
        en: `/en/blog/${slug}`,
        ar: `/ar/blog/${slug}`,
      },
    },
    openGraph: {
      type: "article",
      title: glimpse.title,
      description: glimpse.summary,
      locale: typedLocale,
      publishedTime: glimpse.publishedAt,
      modifiedTime: glimpse.updatedAt ?? glimpse.publishedAt,
      authors: [AUTHOR_NAME[typedLocale]],
      tags: glimpse.tags.map((tag) => tag.name),
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary_large_image",
      title: glimpse.title,
      description: glimpse.summary,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { locale, slug } = await params;
  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);

  const glimpse = await getGlimpse(typedLocale, slug);
  if (!glimpse) notFound();

  const t = await getTranslations({ locale: typedLocale, namespace: "article" });
  const tc = await getTranslations({ locale: typedLocale, namespace: "common" });
  const all = await getGlimpses(typedLocale);

  const currentIndex = Math.max(0, all.findIndex((item) => item.slug === slug)) + 1;
  const headings = extractHeadings(glimpse.body);
  const adjacent = getAdjacentGlimpses(all, slug);

  const relatedBase = getRelatedGlimpses(all, glimpse, 3);
  const related = [...relatedBase];
  if (related.length < 3) {
    for (const item of all) {
      if (related.length >= 3) break;
      if (item.slug === glimpse.slug || related.some((entry) => entry.slug === item.slug)) continue;
      related.push(item);
    }
  }

  const originalLanguage = LOCALE_LABELS[glimpse.selectedLanguage].native;
  const publishedLabel = formatLongDate(glimpse.publishedAt, typedLocale);
  const minReadLabel = tc("minRead", {
    minutes: formatNumber(glimpse.readingMinutes, typedLocale),
  });
  const readLabel = tc("readGlimpse");
  const orbitStyle = { "--orbit": `var(${glimpse.orbit.accentVar})` } as CSSProperties;

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: glimpse.title,
    description: glimpse.summary,
    datePublished: glimpse.publishedAt,
    dateModified: glimpse.updatedAt ?? glimpse.publishedAt,
    inLanguage: glimpse.selectedLanguage,
    author: {
      "@type": "Person",
      name: AUTHOR_NAME[glimpse.selectedLanguage],
      url: "https://github.com/hemedani",
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: absoluteUrl(typedLocale, `/blog/${slug}`),
    keywords: glimpse.tags.map((tag) => tag.name).join(", "),
    articleSection: glimpse.orbit.slug,
  };

  return (
    <main id="main-content" style={orbitStyle}>
      {/* Hero */}
      <section className="relative overflow-hidden pb-12 pt-28 md:pt-36">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] opacity-80"
          style={{
            background:
              "radial-gradient(55% 70% at 78% 18%, color-mix(in srgb, var(--orbit) 16%, transparent), transparent 70%)",
          }}
          aria-hidden="true"
        />

        <div className="container-page">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-ink"
          >
            <span className="inline-block rotate-180">
              <ArrowIcon size={15} className="dir-flip" />
            </span>
            {t("backToAtlas")}
          </Link>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <OrbitBadge orbit={glimpse.orbit} locale={typedLocale} size="md" />
                <span className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-faint">
                  {t("eyebrow")} {padIndex(currentIndex)} / {padIndex(all.length)}
                </span>
              </div>

              <h1 className="mt-6 text-balance font-display text-[clamp(2.4rem,5.4vw,4.5rem)] font-medium leading-[1.12] text-ink">
                {glimpse.title}
              </h1>

              <p className="mt-6 max-w-2xl text-[1.02rem] leading-9 text-muted md:text-[1.1rem]">
                {glimpse.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-6 text-[0.78rem] text-muted">
                <span className="flex flex-col gap-1">
                  <span className="text-[0.62rem] uppercase tracking-[0.18em] text-faint">
                    {t("published")}
                  </span>
                  <span className="text-ink-soft">{publishedLabel}</span>
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-[0.62rem] uppercase tracking-[0.18em] text-faint">
                    {t("readingTime")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-ink-soft">
                    <ClockIcon size={14} />
                    {minReadLabel}
                  </span>
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-[0.62rem] uppercase tracking-[0.18em] text-faint">
                    {t("sourceLabel")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-ink-soft">
                    <GlobeIcon size={14} />
                    {originalLanguage}
                  </span>
                </span>
              </div>

              {glimpse.isTranslated ? (
                <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[0.72rem] text-muted">
                  <SparkIcon size={13} className="text-saffron" />
                  {t("translatedNote", { language: originalLanguage })}
                </p>
              ) : null}
            </div>

            {/* Sigil */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-square w-full max-w-[380px]">
                <div
                  className="animate-spin-slow pointer-events-none absolute inset-0 rounded-full border border-dashed border-line-strong opacity-70"
                  aria-hidden="true"
                >
                  <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color:var(--orbit)] shadow-[0_0_18px_var(--orbit)]" />
                </div>
                <div
                  className="animate-spin-reverse pointer-events-none absolute inset-7 rounded-full border border-dashed border-line opacity-80"
                  aria-hidden="true"
                >
                  <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-turquoise" />
                </div>
                <div className="sigil-frame absolute inset-10">
                  <Sigil seed={glimpse.slug} orbit={glimpse.orbit} count={14} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="hairline" />

      {/* Body + reading rail */}
      <section className="py-12 md:py-16">
        <div className="container-page">
          <div className="mx-auto grid max-w-[1080px] gap-12 lg:grid-cols-[minmax(0,1fr)_240px]">
            <article className="min-w-0">
              <div className="mx-auto w-full max-w-[780px]">
                <ArticleBody body={glimpse.body} />

                {/* Tags & orbit */}
                <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-line pt-8">
                  <span className="text-[0.68rem] uppercase tracking-[0.18em] text-faint">
                    {t("tagsLabel")}
                  </span>
                  {glimpse.tags.map((tag) => (
                    <span
                      key={tag.slug}
                      className="rounded-full border border-line bg-surface px-3 py-1 text-[0.72rem] text-muted"
                    >
                      #{tag.name}
                    </span>
                  ))}
                  <Link href={`/blog?orbit=${glimpse.orbit.slug}`} className="ms-auto">
                    <OrbitBadge orbit={glimpse.orbit} locale={typedLocale} />
                  </Link>
                </div>

                {/* End mark */}
                <div className="mt-14 flex flex-col items-center gap-3 text-center">
                  <SparkIcon size={20} className="text-[color:var(--orbit)]" />
                  <span className="text-[0.64rem] uppercase tracking-[0.28em] text-faint">
                    {t("endMark")}
                  </span>
                  <div className="hairline mt-3" />
                </div>
              </div>
            </article>

            <ReadingRail headings={headings} />
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 ? (
        <section className="container-page py-14 md:py-20" aria-labelledby="related-heading">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">{t("relatedEyebrow")}</span>
              <h2
                id="related-heading"
                className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-tight text-ink"
              >
                {t("relatedTitle")}
              </h2>
            </div>
            <Link
              href="/blog"
              className="group inline-flex w-fit items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-saffron"
            >
              {t("backToAtlas")}
              <ArrowIcon size={15} className="arrow-slide dir-flip" />
            </Link>
          </Reveal>

          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item, i) => {
              const index = all.findIndex((entry) => entry.slug === item.slug) + 1;
              return (
                <Reveal key={item.slug} delay={i * 70} className="h-full">
                  <GlimpseCard
                    glimpse={item}
                    locale={typedLocale}
                    index={index > 0 ? index : 1}
                    variant="compact"
                    minReadLabel={tc("minRead", {
                      minutes: formatNumber(item.readingMinutes, typedLocale),
                    })}
                    readLabel={readLabel}
                  />
                </Reveal>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Prev / Next */}
      {adjacent.previous || adjacent.next ? (
        <nav className="container-page pb-8" aria-label={`${t("prev")} / ${t("next")}`}>
          <div className="grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            {adjacent.previous ? (
              <Link
                href={`/blog/${adjacent.previous.slug}`}
                className="group rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-bg-elevated"
              >
                <span className="inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-faint">
                  <span className="inline-block rotate-180">
                    <ArrowIcon size={13} className="dir-flip" />
                  </span>
                  {t("prev")}
                </span>
                <p className="mt-2 font-display text-lg leading-snug text-ink transition-colors group-hover:text-saffron">
                  {adjacent.previous.title}
                </p>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}
            {adjacent.next ? (
              <Link
                href={`/blog/${adjacent.next.slug}`}
                className="group rounded-2xl border border-line bg-surface p-5 text-end transition-colors hover:border-line-strong hover:bg-bg-elevated"
              >
                <span className="inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-faint">
                  {t("next")}
                  <ArrowIcon size={13} className="dir-flip" />
                </span>
                <p className="mt-2 font-display text-lg leading-snug text-ink transition-colors group-hover:text-saffron">
                  {adjacent.next.title}
                </p>
              </Link>
            ) : null}
          </div>
        </nav>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </main>
  );
}
