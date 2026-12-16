import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/ui/admin";
import { PostForm } from "@/components/admin/post-form";
import { routing, type Locale } from "@/i18n/routing";
import { getAdminPost } from "@/lib/admin/actions/blogPost";
import { getAdminCategories } from "@/lib/admin/actions/category";
import { getAdminTags } from "@/lib/admin/actions/tag";

export default async function AdminEditPostPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);

  const [t, post, categories, tags] = await Promise.all([
    getTranslations({ locale: typedLocale, namespace: "admin.posts" }),
    getAdminPost(id),
    getAdminCategories({ limit: 200 }),
    getAdminTags({ limit: 200 }),
  ]);

  if (!post.success || !post.body) notFound();

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <PageHeader title={t("edit")} description={t("formDescription")} />
      <PostForm
        post={post.body}
        categories={categories.success ? categories.body : []}
        tags={tags.success ? tags.body : []}
      />
    </div>
  );
}
