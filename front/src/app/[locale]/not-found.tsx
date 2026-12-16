import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { BrandMark } from "@/components/blog/OrbitGlyph";
import { ArrowIcon } from "@/components/ui/icons";

/**
 * Fallback for URLs that do not match any segment inside the `(site)` group.
 * Public pages use `(site)/not-found.tsx`, which keeps the site chrome.
 */
export default async function LocaleNotFound() {
  const t = await getTranslations("notFound");

  return (
    <main id="main-content" className="grid min-h-dvh place-items-center px-6 py-24">
      <div className="mx-auto max-w-md text-center">
        <BrandMark size={64} className="mx-auto text-saffron" />
        <h1 className="mt-8 font-display text-3xl font-medium text-ink">{t("title")}</h1>
        <p className="mt-4 text-sm leading-7 text-muted">{t("body")}</p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-saffron px-6 py-3 text-sm font-semibold text-black"
        >
          {t("cta")}
          <ArrowIcon size={16} className="dir-flip" />
        </Link>
      </div>
    </main>
  );
}
