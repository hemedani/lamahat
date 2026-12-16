import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AuthCard } from "@/components/admin/auth/auth-card";
import { SetupForm } from "@/components/admin/auth/setup-form";
import { Link, redirect } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { getSession } from "@/lib/admin/session";
import { safeAdminNext } from "@/lib/admin/next-path";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "admin.setup" });
  return { title: t("title"), robots: { index: false, follow: false } };
}

export default async function AdminSetupPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);

  if (await getSession()) {
    redirect({ href: "/admin", locale: typedLocale });
  }

  const query = await searchParams;
  const requested = Array.isArray(query.next) ? query.next[0] : query.next;
  const nextPath = safeAdminNext(requested, `/${typedLocale}/admin`);

  const t = await getTranslations({ locale: typedLocale, namespace: "admin.setup" });

  return (
    <main id="main-content" className="admin-auth">
      <AuthCard
        title={t("title")}
        description={t("description")}
        footer={
          <p className="flex flex-wrap items-center gap-1.5">
            <span>{t("loginHint")}</span>
            <Link href="/admin/login" className="font-semibold text-saffron hover:underline">
              {t("loginLink")}
            </Link>
          </p>
        }
      >
        <SetupForm nextPath={nextPath} />
      </AuthCard>
    </main>
  );
}
