import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/chrome/Footer";
import { Header } from "@/components/chrome/Header";
import { routing, type Locale } from "@/i18n/routing";
import { THEME_COOKIE, parseTheme } from "@/lib/theme";

export default async function SiteLayout({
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

  const theme = parseTheme((await cookies()).get(THEME_COOKIE)?.value);

  return (
    <>
      <Header theme={theme} />
      {children}
      <Footer locale={typedLocale} />
    </>
  );
}
