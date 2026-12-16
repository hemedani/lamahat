import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/ui/admin";
import { TagsClient } from "@/components/admin/tags-client";
import { Pagination } from "@/components/admin/pagination";
import { SearchForm } from "@/components/admin/search-form";
import { routing, type Locale } from "@/i18n/routing";
import { countAdminTags, getAdminTags } from "@/lib/admin/actions/tag";

const LIMIT = 20;

export default async function AdminTagsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);

  const { page: pageParam, q } = await searchParams;
  const page = Math.max(1, Number.parseInt(pageParam ?? "1", 10) || 1);
  const search = q?.trim() || undefined;

  const [t, tCommon, rows, total] = await Promise.all([
    getTranslations({ locale: typedLocale, namespace: "admin.tags" }),
    getTranslations({ locale: typedLocale, namespace: "admin.common" }),
    getAdminTags({ page, limit: LIMIT, search }),
    countAdminTags(search),
  ]);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <PageHeader
        title={t("title")}
        description={t("description")}
        actions={
          <SearchForm
            basePath="/admin/tags"
            defaultValue={search ?? ""}
            placeholder={tCommon("searchPlaceholder")}
            searchLabel={tCommon("search")}
          />
        }
      />
      <TagsClient rows={rows.success ? rows.body : []} />
      <Pagination
        basePath="/admin/tags"
        page={page}
        limit={LIMIT}
        total={total.success ? total.body : 0}
        query={{ q: search }}
        labels={{
          previous: tCommon("previous"),
          next: tCommon("next"),
          page: tCommon("page"),
          of: tCommon("of"),
        }}
      />
    </div>
  );
}
