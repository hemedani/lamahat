import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, dirFor, type Locale } from "@/i18n/routing";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import "../app/globals.css";

export function generateStaticParams(): Array<{ locale: Locale }> {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale: locale as Locale, namespace: "common" });
  return {
    title: {
      default: t("siteName"),
      template: `%s — ${t("siteName")}`,
    },
    description: t("siteDescription"),
    openGraph: {
      type: "website",
      siteName: t("siteName"),
      title: t("siteName"),
      description: t("siteDescription"),
      locale,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const activeLocale = locale as Locale;
  setRequestLocale(activeLocale);

  const dir = dirFor(activeLocale);
  const t = await getTranslations({ locale: activeLocale, namespace: "common" });

  return (
    <html lang={activeLocale} dir={dir}>
      <body>
        <NextIntlClientProvider>
          <a className="skip-link" href="#main-content">{t("skipToContent")}</a>
          <div className="site-frame">
            <SiteHeader locale={activeLocale} />
            {children}
            <SiteFooter locale={activeLocale} />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
