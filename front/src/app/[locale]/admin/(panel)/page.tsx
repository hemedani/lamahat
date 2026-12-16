import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Badge, Button, PageHeader } from "@/components/ui/admin";
import {
  DonateIcon,
  FolderIcon,
  PenIcon,
  SparkIcon,
  TagIcon,
} from "@/components/ui/icons";
import { routing, type Locale } from "@/i18n/routing";
import { requireStaff } from "@/lib/admin/session";
import { adminFeatures } from "@/lib/admin/flags";
import { countAdminPosts } from "@/lib/admin/actions/blogPost";
import { countAdminCategories } from "@/lib/admin/actions/category";
import { countAdminTags } from "@/lib/admin/actions/tag";
import { countAdminDonationLinks } from "@/lib/admin/actions/donationLink";
import { getHero } from "@/lib/admin/actions/hero";
import { LOCALE_LABELS } from "@/lib/format";
import { DeniedToast } from "@/components/admin/denied-toast";

function numberOrDash(result: { success: true; body: number } | { success: false }): string {
  return result.success ? new Intl.NumberFormat("en").format(result.body) : "—";
}

export default async function AdminDashboardPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ denied?: string }>;
}) {
  const { locale } = await params;
  const { denied } = await searchParams;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);

  const session = await requireStaff(typedLocale);
  const t = await getTranslations({ locale: typedLocale, namespace: "admin.dashboard" });
  const tRoles = await getTranslations({ locale: typedLocale, namespace: "admin.roles" });
  const tErrors = await getTranslations({ locale: typedLocale, namespace: "admin.errors" });
  const name = session.user.displayName || session.user.email || "";

  const isAdminUser = session.user.role === "admin";
  const [published, drafts, categories, tags, donations] = await Promise.all([
    countAdminPosts({ status: "published" }),
    countAdminPosts({ status: "draft" }),
    countAdminCategories(),
    countAdminTags(),
    isAdminUser ? countAdminDonationLinks() : Promise.resolve({ success: true as const, body: 0 }),
  ]);

  const heroEntries = isAdminUser && adminFeatures.hero
    ? await Promise.all(
        routing.locales.map(async (item) => ({
          locale: item,
          result: await getHero(item, false),
        })),
      )
    : [];

  const stats = [
    { key: "published", label: t("published"), value: numberOrDash(published), icon: <PenIcon size={18} />, href: "/admin/posts?status=published" },
    { key: "drafts", label: t("drafts"), value: numberOrDash(drafts), icon: <PenIcon size={18} />, href: "/admin/posts?status=draft" },
    { key: "categories", label: t("categories"), value: numberOrDash(categories), icon: <FolderIcon size={18} />, href: "/admin/categories" },
    { key: "tags", label: t("tags"), value: numberOrDash(tags), icon: <TagIcon size={18} />, href: "/admin/tags" },
    ...(isAdminUser
      ? [{ key: "donations", label: t("donations"), value: numberOrDash(donations), icon: <DonateIcon size={18} />, href: "/admin/donations" }]
      : []),
  ];

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8">
      {denied ? <DeniedToast message={tErrors("forbidden")} /> : null}
      <PageHeader
        title={t("title")}
        description={t("welcome", { name })}
        actions={<Badge variant={session.user.role === "admin" ? "warning" : "neutral"}>{tRoles(session.user.role ?? "user")}</Badge>}
      />

      <section aria-labelledby="admin-stats">
        <h2 id="admin-stats" className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          {t("stats")}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {stats.map((stat) => (
            <Link
              key={stat.key}
              href={stat.href}
              className="group rounded-2xl border border-line bg-bg-elevated p-5 transition-colors hover:border-line-strong"
            >
              <span className="text-faint transition-colors group-hover:text-saffron">{stat.icon}</span>
              <p className="mt-4 font-display text-3xl text-ink">{stat.value}</p>
              <p className="mt-1 text-xs text-muted">{stat.label}</p>
            </Link>
          ))}
        </div>
      </section>

      {isAdminUser && adminFeatures.hero ? (
        <section aria-labelledby="admin-hero">
          <h2 id="admin-hero" className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            <SparkIcon size={14} /> {t("hero")}
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {heroEntries.map(({ locale: item, result }) => (
              <div key={item} className="rounded-2xl border border-line bg-bg-elevated p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink">{LOCALE_LABELS[item].native}</span>
                  <Badge variant={result.success && result.body ? "success" : "outline"} dir={LOCALE_LABELS[item].dir}>
                    {result.success && result.body ? result.body.slug ?? "—" : t("heroEmpty")}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="admin-quick">
        <h2 id="admin-quick" className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          {t("quick")}
        </h2>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link href="/admin/posts/new">{t("newPost")}</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/admin/posts">{t("managePosts")}</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/admin/categories">{t("manageContent")}</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/">{t("viewSite")}</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
