import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button, PageHeader } from "@/components/ui/admin";
import { PostsClient } from "@/components/admin/posts-client";
import { Pagination } from "@/components/admin/pagination";
import { SearchForm } from "@/components/admin/search-form";
import { routing, type Locale } from "@/i18n/routing";
import { getAdminPosts, type AdminPostStatus } from "@/lib/admin/actions/blogPost";
import { getAdminCategories } from "@/lib/admin/actions/category";
import { getAdminTags } from "@/lib/admin/actions/tag";
import { PostFilters } from "@/components/admin/post-filters";

const LIMIT = 20;
const STATUSES: AdminPostStatus[] = ["all", "draft", "published"];

function parseStatus(value: string | undefined): AdminPostStatus {
  return STATUSES.includes(value as AdminPostStatus) ? (value as AdminPostStatus) : "all";
}

export default async function AdminPostsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string; status?: string; q?: string; category?: string; tag?: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);

  const { page: pageParam, status: statusParam, q, category, tag } = await searchParams;
  const page = Math.max(1, Number.parseInt(pageParam ?? "1", 10) || 1);
  const status = parseStatus(statusParam);
  const search = q?.trim() || undefined;

  const [t, tCommon, result, categories, tags] = await Promise.all([
    getTranslations({ locale: typedLocale, namespace: "admin.posts" }),
    getTranslations({ locale: typedLocale, namespace: "admin.common" }),
    getAdminPosts({ page, limit: LIMIT, status, search, categoryId: category, tagIds: tag ? [tag] : undefined }),
    getAdminCategories({ limit: 200 }),
    getAdminTags({ limit: 200 }),
  ]);

  const rows = result.success ? result.body.rows : [];
  const total = result.success ? result.body.total : 0;

  const tabs = [
    { key: "all" as const, label: t("all") },
    { key: "draft" as const, label: t("draft") },
    { key: "published" as const, label: t("published") },
  ];

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <PageHeader
        title={t("title")}
        description={t("description")}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <SearchForm
              basePath="/admin/posts"
              defaultValue={search ?? ""}
              placeholder={t("searchPlaceholder")}
              searchLabel={tCommon("search")}
            />
            <Button asChild size="sm">
              <Link href="/admin/posts/new">{t("new")}</Link>
            </Button>
          </div>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((tab) => (
          <Button
            key={tab.key}
            asChild
            size="sm"
            variant={status === tab.key ? "primary" : "secondary"}
          >
            <Link href={tab.key === "all" ? "/admin/posts" : `/admin/posts?status=${tab.key}`}>
              {tab.label}
            </Link>
          </Button>
        ))}
      </div>

      <PostFilters
        status={status}
        search={search}
        categoryId={category}
        tagId={tag}
        categories={categories.success ? categories.body : []}
        tags={tags.success ? tags.body : []}
      />

      <PostsClient rows={rows} />
      <Pagination
        basePath="/admin/posts"
        page={page}
        limit={LIMIT}
        total={total}
        query={{ q: search, status: status === "all" ? undefined : status, category, tag }}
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
