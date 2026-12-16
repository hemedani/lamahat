import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/ui/admin";
import { DonationsClient } from "@/components/admin/donations-client";
import { Pagination } from "@/components/admin/pagination";
import { routing, type Locale } from "@/i18n/routing";
import { requireAdmin } from "@/lib/admin/session";
import { getAdminDonationLinks } from "@/lib/admin/actions/donationLink";

const LIMIT = 20;

export default async function AdminDonationsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);
  await requireAdmin(typedLocale);

  const { page: pageParam } = await searchParams;
  const page = Math.max(1, Number.parseInt(pageParam ?? "1", 10) || 1);

  const [t, tCommon, result] = await Promise.all([
    getTranslations({ locale: typedLocale, namespace: "admin.donations" }),
    getTranslations({ locale: typedLocale, namespace: "admin.common" }),
    getAdminDonationLinks({ page, limit: LIMIT }),
  ]);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <PageHeader title={t("title")} description={t("description")} />
      <DonationsClient rows={result.success ? result.body.rows : []} />
      <Pagination
        basePath="/admin/donations"
        page={page}
        limit={LIMIT}
        total={result.success ? result.body.total : 0}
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
