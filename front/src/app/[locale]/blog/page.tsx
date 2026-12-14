import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import PostExplorer from "@/components/blog/post-explorer";
import { getBlogPosts } from "@/lib/actions";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale: locale as Locale, namespace: "blog" });
  return { title: t("title"), description: t("intro") };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const activeLocale = locale as Locale;
  setRequestLocale(activeLocale);

  const t = await getTranslations({ locale: activeLocale, namespace: "blog" });
  const postsResult = await getBlogPosts(50);
  const posts = postsResult.success ? postsResult.body : [];

  return (
    <main id="main-content" className="archive-page page-width">
      <div className="archive-page__breadcrumb">
        <Link href="/">{t("backHome")}</Link>
        <span aria-hidden="true">/</span>
        <span>{t("eyebrow")}</span>
      </div>
      <header className="archive-hero">
        <p className="eyebrow"><span className="eyebrow__spark">✳</span>{t("eyebrow")}</p>
        <h1>{t("title")}</h1>
        <p>{t("intro")}</p>
        <span className="archive-hero__index" aria-hidden="true">L / 02</span>
      </header>

      <section className="archive-content" aria-label={t("eyebrow")}>
        <PostExplorer
          posts={posts}
          locale={activeLocale}
          interactive
          copy={{
            searchLabel: t("searchLabel"),
            searchPlaceholder: t("searchPlaceholder"),
            allTopics: t("allTopics"),
            resultCount: t("resultCount"),
            fallbackTopic: t("fallbackTopic"),
            readMore: t("readMore"),
            minuteRead: t("minuteRead"),
            emptyTitle: t("emptyTitle"),
            emptyBody: t("emptyBody"),
            emptyAction: t("emptyAction"),
            emptyHref: "/support",
            noResultsTitle: t("noResultsTitle"),
            noResultsBody: t("noResultsBody"),
            clearFilters: t("clearFilters"),
          }}
        />
      </section>
    </main>
  );
}
