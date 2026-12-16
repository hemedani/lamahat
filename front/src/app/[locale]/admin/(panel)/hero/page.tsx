import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/ui/admin";
import { HeroClient } from "@/components/admin/hero-client";
import { routing, type Locale } from "@/i18n/routing";
import { requireAdmin } from "@/lib/admin/session";
import { adminFeatures } from "@/lib/admin/flags";
import { getAdminPosts } from "@/lib/admin/actions/blogPost";
import { getHero } from "@/lib/admin/actions/hero";
import type { BackendLocale, BlogPostDTO } from "@/lib/api";

export default async function AdminHeroPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);
  await requireAdmin(typedLocale);
  if (!adminFeatures.hero) notFound();

  const [t, posts, fa, en, ar] = await Promise.all([
    getTranslations({ locale: typedLocale, namespace: "admin.hero" }),
    getAdminPosts({ status: "published", limit: 100 }),
    getHero("fa", false),
    getHero("en", false),
    getHero("ar", false),
  ]);

  const current: Record<BackendLocale, BlogPostDTO | null> = {
    fa: fa.success ? fa.body : null,
    en: en.success ? en.body : null,
    ar: ar.success ? ar.body : null,
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <PageHeader title={t("title")} description={t("description")} />
      <HeroClient posts={posts.success ? posts.body.rows : []} current={current} locale={typedLocale} />
    </div>
  );
}
