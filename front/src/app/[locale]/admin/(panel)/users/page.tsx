import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button, EmptyState, PageHeader } from "@/components/ui/admin";
import { UsersClient } from "@/components/admin/users-client";
import { Pagination } from "@/components/admin/pagination";
import { SearchForm } from "@/components/admin/search-form";
import { routing, type Locale } from "@/i18n/routing";
import { requireAdmin } from "@/lib/admin/session";
import { adminFeatures } from "@/lib/admin/flags";
import { getAdminUsers } from "@/lib/admin/actions/users";

const LIMIT = 20;
const ROLES = ["user", "author", "admin"] as const;
const STATUSES = ["active", "suspended", "deleted"] as const;

type Role = (typeof ROLES)[number];
type Status = (typeof STATUSES)[number];

export default async function AdminUsersPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string; q?: string; role?: string; status?: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);
  await requireAdmin(typedLocale);
  if (!adminFeatures.users) notFound();

  const { page: pageParam, q, role: roleParam, status: statusParam } = await searchParams;
  const page = Math.max(1, Number.parseInt(pageParam ?? "1", 10) || 1);
  const search = q?.trim() || undefined;
  const role = ROLES.includes(roleParam as Role) ? (roleParam as Role) : undefined;
  const status = STATUSES.includes(statusParam as Status) ? (statusParam as Status) : undefined;

  const [t, tCommon, tRoles, result] = await Promise.all([
    getTranslations({ locale: typedLocale, namespace: "admin.users" }),
    getTranslations({ locale: typedLocale, namespace: "admin.common" }),
    getTranslations({ locale: typedLocale, namespace: "admin.roles" }),
    getAdminUsers({ page, limit: LIMIT, search, role, status }),
  ]);
  const rows = result.success ? result.body.rows : [];
  const total = result.success ? result.body.total : 0;

  const query = { q: search, role, status };
  const filterHref = (nextRole?: Role, nextStatus?: Status) => {
    const values = new URLSearchParams();
    if (search) values.set("q", search);
    if (nextRole) values.set("role", nextRole);
    if (nextStatus) values.set("status", nextStatus);
    const suffix = values.toString();
    return suffix ? `/admin/users?${suffix}` : "/admin/users";
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <PageHeader
        title={t("title")}
        description={t("description")}
        actions={
          <SearchForm
            basePath="/admin/users"
            defaultValue={search ?? ""}
            placeholder={t("searchPlaceholder")}
            searchLabel={tCommon("search")}
          />
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        <Button asChild size="sm" variant={!role ? "primary" : "secondary"}>
          <Link href={filterHref(undefined, status)}>{t("filterAll")}</Link>
        </Button>
        {ROLES.map((item) => (
          <Button key={item} asChild size="sm" variant={role === item ? "primary" : "secondary"}>
            <Link href={filterHref(item, status)}>{tRoles(item)}</Link>
          </Button>
        ))}
      </div>

      {rows.length === 0 ? <EmptyState title={t("empty")} /> : null}
      <UsersClient rows={rows} />

      <div className="flex flex-wrap items-center gap-2">
        <Button asChild size="sm" variant={!status ? "primary" : "secondary"}>
          <Link href={filterHref(role, undefined)}>{t("filterAll")}</Link>
        </Button>
        {STATUSES.map((item) => (
          <Button key={item} asChild size="sm" variant={status === item ? "primary" : "secondary"}>
            <Link href={filterHref(role, item)}>{t(`statuses.${item}`)}</Link>
          </Button>
        ))}
      </div>

      <Pagination
        basePath="/admin/users"
        page={page}
        limit={LIMIT}
        total={total}
        query={query}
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
