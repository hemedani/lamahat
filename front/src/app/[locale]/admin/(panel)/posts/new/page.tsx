import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/ui/admin";
import { PostForm } from "@/components/admin/post-form";
import { routing, type Locale } from "@/i18n/routing";
import { getAdminCategories } from "@/lib/admin/actions/category";
import { getAdminTags } from "@/lib/admin/actions/tag";

export default async function AdminNewPostPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);

  const [t, categories, tags] = await Promise.all([
    getTranslations({ locale: typedLocale, namespace: "admin.posts" }),
    getAdminCategories({ limit: 200 }),
    getAdminTags({ limit: 200 }),
  ]);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <PageHeader title={t("new")} description={t("formDescription")} />
      <PostForm
        categories={categories.success ? categories.body : []}
        tags={tags.success ? tags.body : []}
      />
    </div>
  );
}
