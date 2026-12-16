import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button, PageHeader } from "@/components/ui/admin";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { Badge } from "@/components/ui/admin";
import { routing, type Locale } from "@/i18n/routing";
import { getAdminPost } from "@/lib/admin/actions/blogPost";
import { formatDate, localizedValue } from "@/lib/admin/format";

export default async function AdminPreviewPostPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);

  const [t, tCommon, result] = await Promise.all([
    getTranslations({ locale: typedLocale, namespace: "admin.posts" }),
    getTranslations({ locale: typedLocale, namespace: "admin.common" }),
    getAdminPost(id),
  ]);
  if (!result.success || !result.body) notFound();
  const post = result.body;

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <PageHeader
        title={t("preview")}
        description={t("previewDescription")}
        actions={
          <Button asChild size="sm" variant="secondary">
            <Link href={`/admin/posts/${id}`}>{tCommon("edit")}</Link>
          </Button>
        }
      />
      <article className="rounded-2xl border border-line bg-surface p-6 md:p-10">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Badge variant={post.status === "published" ? "success" : "outline"}>
            {post.status === "published" ? t("published") : t("draft")}
          </Badge>
          {post.publishedAt ? (
            <span className="text-xs text-muted">{formatDate(post.publishedAt, typedLocale)}</span>
          ) : null}
        </div>
        <h1 className="text-balance font-display text-3xl font-medium text-ink md:text-4xl">
          {localizedValue(post.title, typedLocale) || post.slug}
        </h1>
        {localizedValue(post.summary, typedLocale) ? (
          <p className="mt-4 text-lg leading-8 text-muted">{localizedValue(post.summary, typedLocale)}</p>
        ) : null}
        <div className="mt-8">
          <ArticleBody body={localizedValue(post.body, typedLocale)} />
        </div>
      </article>
    </div>
  );
}
