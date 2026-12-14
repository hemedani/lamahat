import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { Glimpse } from "@/types/content";
import { formatNumber } from "@/lib/format";
import { GlimpseCard } from "@/components/blog/GlimpseCard";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/ui/icons";

export async function LatestGlimpses({
  glimpses,
  locale,
}: {
  glimpses: Glimpse[];
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "home" });
  const tc = await getTranslations({ locale, namespace: "common" });
  if (glimpses.length === 0) return null;

  const [featured, ...rest] = glimpses.slice(0, 5);
  const readLabel = tc("readGlimpse");
  const minReadFor = (minutes: number) =>
    tc("minRead", { minutes: formatNumber(minutes, locale) });

  return (
    <section className="container-page py-20 md:py-28" aria-labelledby="latest-heading">
      <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <span className="eyebrow">{t("latestEyebrow")}</span>
          <h2 id="latest-heading" className="mt-4 font-display text-[clamp(2.2rem,4.6vw,3.6rem)] font-medium leading-[1.1] text-ink">
            {t("latestTitle")}
          </h2>
          <p className="mt-4 max-w-lg text-[0.95rem] leading-8 text-muted">{t("latestIntro")}</p>
        </div>
        <Link
          href="/blog"
          className="group inline-flex w-fit items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-saffron"
        >
          <span className="link-underline">{t("viewAtlas")}</span>
          <ArrowIcon size={16} className="arrow-slide dir-flip" />
        </Link>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-12">
        <Reveal className="lg:col-span-7" delay={40}>
          <GlimpseCard
            glimpse={featured}
            locale={locale}
            index={1}
            variant="feature"
            minReadLabel={minReadFor(featured.readingMinutes)}
            readLabel={readLabel}
          />
        </Reveal>

        {rest.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5">
            {rest.map((glimpse, i) => (
              <Reveal key={glimpse.slug} delay={80 + i * 70} className="h-full">
                <GlimpseCard
                  glimpse={glimpse}
                  locale={locale}
                  index={i + 2}
                  variant="compact"
                  minReadLabel={minReadFor(glimpse.readingMinutes)}
                  readLabel={readLabel}
                />
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
