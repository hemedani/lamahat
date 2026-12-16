import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { BrandMark } from "@/components/blog/OrbitGlyph";
import { ArrowIcon } from "@/components/ui/icons";

export default async function LocaleNotFound() {
  const t = await getTranslations("notFound");

  return (
    <main id="main-content" className="relative grid min-h-[86svh] place-items-center overflow-hidden px-6 pb-20 pt-32">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(45% 50% at 50% 40%, color-mix(in srgb, var(--iris) 12%, transparent), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-xl text-center">
        <BrandMark size={88} className="animate-drift mx-auto text-saffron" />
        <span className="eyebrow eyebrow-no-rule mt-8 justify-center">{t("eyebrow")}</span>
        <h1 className="mt-5 text-balance font-display text-[clamp(2.4rem,5.6vw,4.2rem)] font-medium leading-[1.1] text-ink">
          {t("title")}
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[0.98rem] leading-8 text-muted">{t("body")}</p>
        <Link
          href="/"
          className="group mt-9 inline-flex items-center gap-2.5 rounded-full bg-saffron px-6 py-3 text-sm font-semibold text-black transition-all hover:brightness-110 hover:shadow-[0_0_40px_-10px_var(--saffron)]"
        >
          {t("cta")}
          <ArrowIcon size={16} className="arrow-slide dir-flip" />
        </Link>
      </div>
    </main>
  );
}
