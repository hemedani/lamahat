import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdminShell } from "@/components/admin/shell";
import { routing, dirFor, type Locale } from "@/i18n/routing";
import { requireStaff } from "@/lib/admin/session";
import { adminFeatures } from "@/lib/admin/flags";
import { THEME_COOKIE, parseTheme } from "@/lib/theme";
import { ToastProvider } from "@/components/ui/admin";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);

  const session = await requireStaff(typedLocale);
  const theme = parseTheme((await cookies()).get(THEME_COOKIE)?.value);
  const tCommon = await getTranslations({ locale: typedLocale, namespace: "admin.common" });

  return (
    <ToastProvider dir={dirFor(typedLocale)} closeLabel={tCommon("close")}>
      <AdminShell user={session.user} features={adminFeatures} theme={theme}>
        {children}
      </AdminShell>
    </ToastProvider>
  );
}
