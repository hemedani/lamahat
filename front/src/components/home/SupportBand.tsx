import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { BrandMark } from "@/components/blog/OrbitGlyph";
import { ArrowIcon, HeartIcon } from "@/components/ui/icons";

export async function SupportBand({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home" });

  return (
    <section className="container-page pb-10 pt-6">
      <div className="relative overflow-hidden rounded-[2.2rem] border border-line bg-bg-elevated/60 px-7 py-12 sm:px-12 md:px-16 md:py-16">
        <div
          className="pointer-events-none absolute inset-0 opacity-80"
          style={{
            background:
              "radial-gradient(60% 120% at 100% 0%, color-mix(in srgb, var(--saffron) 16%, transparent), transparent 60%), radial-gradient(50% 100% at 0% 100%, color-mix(in srgb, var(--turquoise) 12%, transparent), transparent 60%)",
          }}
          aria-hidden="true"
        />
        <BrandMark
          size={360}
          className="pointer-events-none absolute -end-20 -top-24 text-saffron opacity-[0.07]"
        />

        <div className="relative grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="eyebrow">{t("supportEyebrow")}</span>
            <h2 className="mt-4 max-w-2xl text-balance font-display text-[clamp(2.3rem,5vw,4rem)] font-medium leading-[1.08] text-ink">
              {t("supportTitle")}
            </h2>
            <p className="mt-5 max-w-xl text-[0.98rem] leading-8 text-muted">{t("supportBody")}</p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Link
              href="/support"
              className="group inline-flex items-center gap-3 rounded-full border border-saffron/60 bg-saffron/10 px-6 py-3.5 text-sm font-semibold text-saffron transition-all duration-300 hover:bg-saffron hover:text-black"
            >
              <HeartIcon size={17} />
              {t("supportCta")}
              <ArrowIcon size={16} className="arrow-slide dir-flip" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
