import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { IBM_Plex_Sans_Arabic, JetBrains_Mono, Noto_Naskh_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing, dirFor, type Locale } from "@/i18n/routing";
import { Header } from "@/components/chrome/Header";
import { Footer } from "@/components/chrome/Footer";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "../globals.css";

/**
 * Estedad (variable, Farsi digits) — every Persian glyph on the site.
 * Latin companion for display and body text: Plus Jakarta Sans, a compact
 * low-contrast geometric sans that shares Estedad's screen-first proportions.
 */
const estedad = localFont({
  src: "../fonts/Estedad-FD-Variable.woff2",
  variable: "--font-estedad",
  weight: "100 900",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

/** Arabic companion with the same calm, low-contrast sans voice. */
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

/** Reserved for Quranic verses, which keep their traditional Naskh voice. */
const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-naskh",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

/** Applied before first paint so the persisted theme never flashes. */
const THEME_BOOTSTRAP = `(function(){try{var t=localStorage.getItem("lamahat-theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t}else{document.documentElement.dataset.theme="dark"}}catch(e){document.documentElement.dataset.theme="dark"}})();`;

export function generateStaticParams(): Array<{ locale: Locale }> {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07090d" },
    { media: "(prefers-color-scheme: light)", color: "#f4eee2" },
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const typedLocale = locale as Locale;
  const description = SITE_DESCRIPTION[typedLocale];

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${SITE_NAME} · لمحات`,
      template: `%s · ${SITE_NAME}`,
    },
    description,
    applicationName: SITE_NAME,
    authors: [{ name: "Seyyed Amir Masoud Hosseini", url: "https://github.com/hemedani" }],
    creator: "Seyyed Amir Masoud Hosseini",
    keywords:
      typedLocale === "fa"
        ? ["لمحات", "وبلاگ", "قرآن", "شعر فارسی", "ریاضیات", "هوش مصنوعی", "لسان"]
        : typedLocale === "ar"
          ? ["لمحات", "مدونة", "القرآن", "الشعر الفارسي", "الرياضيات", "الذكاء الاصطناعي", "لسان"]
          : ["Lamahat", "blog", "Quran", "Persian poetry", "mathematics", "AI philosophy", "Lesan"],
    alternates: {
      canonical: "/",
      languages: {
        fa: "/",
        en: "/en",
        ar: "/ar",
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: `${SITE_NAME} · لمحات`,
      description,
      locale: typedLocale,
    },
    twitter: {
      card: "summary_large_image",
      title: `${SITE_NAME} · لمحات`,
      description,
    },
    icons: {
      icon: "/favicon.svg",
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
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const typedLocale = locale as Locale;
  // Enable static rendering: pin the request locale explicitly.
  setRequestLocale(typedLocale);

  const dir = dirFor(typedLocale);
  const messages = await getMessages();
  const t = await getTranslations({ locale: typedLocale, namespace: "common" });

  return (
    <html
      lang={typedLocale}
      dir={dir}
      data-theme="dark"
      suppressHydrationWarning
      className={`${estedad.variable} ${jakarta.variable} ${plexArabic.variable} ${naskh.variable} ${jetbrains.variable}`}
    >
      {/* suppressHydrationWarning: browser extensions (e.g. Grammarly) inject
          attributes onto <body> before React hydrates. */}
      <body className="min-h-dvh antialiased" suppressHydrationWarning>
        {/* `beforeInteractive` inline scripts are hoisted into <head> by Next.js
            and run before paint, so the persisted theme never flashes. */}
        <Script id="lamahat-theme-bootstrap" strategy="beforeInteractive">
          {THEME_BOOTSTRAP}
        </Script>
        <div className="site-backdrop" aria-hidden="true" />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-saffron focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider messages={messages}>
          <Header />
          {children}
          <Footer locale={typedLocale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
