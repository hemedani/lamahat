import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  // Explicit locale passed to getTranslations (project convention).
  const t = await getTranslations({ locale: locale as Locale, namespace: "home" });

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-bold">{t("title")}</h1>
      <p className="mt-4 text-lg opacity-80">{t("intro")}</p>
      <nav className="mt-8 flex flex-wrap gap-4">
        {/* Blog list route is Phase 2; link kept for structure. */}
        <Link href="/" className="underline">{t("readBlog")}</Link>
        <Link href="/support" className="rounded border px-4 py-2">
          {t("support")}
        </Link>
      </nav>
    </main>
  );
}
