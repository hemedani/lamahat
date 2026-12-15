import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { OrbitGlyph } from "@/components/blog/OrbitGlyph";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRightIcon } from "@/components/ui/icons";

const ELSEWHERE = [
  { href: "https://github.com/hemedani", key: "github" },
  { href: "https://github.com/MiaadTeam/lesan", key: "lesan" },
] as const;

interface ObserverIntroProps {
  locale: Locale;
}

/**
 * "The Observer" — a short first-person introduction placed right after the
 * hero. The portrait is graded in two variants (Observatory / Manuscript) via
 * PhotoCraft and swapped by theme in CSS, so it sits naturally in both skins.
 */
export async function ObserverIntro({ locale }: ObserverIntroProps) {
  const t = await getTranslations({ locale, namespace: "about" });

  return (
    <section
      className="relative overflow-hidden py-16 md:py-24"
      aria-labelledby="observer-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-90"
        style={{
          background:
            "radial-gradient(38% 46% at 20% 52%, color-mix(in srgb, var(--saffron) 8%, transparent), transparent 72%), radial-gradient(34% 42% at 82% 18%, color-mix(in srgb, var(--turquoise) 6%, transparent), transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Portrait */}
          <Reveal className="lg:col-span-5">
            <figure className="relative mx-auto w-full max-w-[400px]">
              {/* Orbiting rings */}
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[132%] -translate-x-1/2 -translate-y-1/2"
                aria-hidden="true"
              >
                <div className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-line-strong opacity-70">
                  <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-saffron shadow-[0_0_16px_var(--saffron)]" />
                </div>
                <div className="animate-spin-reverse absolute inset-[11%] rounded-full border border-dashed border-line opacity-80">
                  <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-turquoise shadow-[0_0_14px_var(--turquoise)]" />
                </div>
              </div>

              <div className="observer-mount">
                <div className="observer-portrait">
                  <Image
                    src="/khodam-observatory.webp"
                    alt={t("portraitAlt")}
                    width={880}
                    height={1100}
                    sizes="(max-width: 1024px) 88vw, 400px"
                    className="observer-photo observer-photo-dark"
                  />
                  <Image
                    src="/khodam-manuscript.webp"
                    alt={t("portraitAlt")}
                    width={880}
                    height={1100}
                    sizes="(max-width: 1024px) 88vw, 400px"
                    className="observer-photo observer-photo-light"
                  />
                </div>
              </div>

              {/* Floating badge */}
              <div className="glass absolute -top-3 start-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.64rem] text-ink-soft">
                <OrbitGlyph glyph="shamse" size={13} className="text-saffron" />
                {t("badge")}
              </div>

              <figcaption className="mt-6 flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                <div className="min-w-0">
                  <p className="font-display text-lg leading-snug text-ink">
                    <span dir="ltr">{t("nameLatin")}</span>
                  </p>
                  <p className="mt-1 font-persian text-sm leading-relaxed text-muted">
                    <span dir="rtl">{t("nameNative")}</span>
                  </p>
                </div>
                <p className="text-start text-[0.66rem] uppercase tracking-[0.16em] text-faint sm:text-end">
                  {t("captionRole")}
                </p>
              </figcaption>
            </figure>
          </Reveal>

          {/* Introduction */}
          <Reveal className="lg:col-span-7" delay={90}>
            <span className="eyebrow">{t("eyebrow")}</span>
            <h2
              id="observer-heading"
              className="mt-4 max-w-2xl text-balance font-display text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.14] text-ink"
            >
              {t("heading")}
            </h2>

            <div className="mt-7 max-w-2xl space-y-5 text-[0.98rem] leading-9 text-ink-soft">
              <p>{t("p1")}</p>
              <p className="whitespace-pre-line">{t("p2")}</p>
            </div>

            <blockquote className="my-7 max-w-2xl border-s-2 border-saffron ps-5 font-display text-[clamp(1.3rem,2.1vw,1.7rem)] italic leading-[1.6] text-ink">
              {t("quote")}
            </blockquote>

            <p className="max-w-2xl text-[0.98rem] leading-9 text-ink-soft">{t("p3")}</p>

            <div className="mt-8 flex max-w-2xl flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
              <div>
                <p className="font-display text-lg text-ink">{t("signatureName")}</p>
                <p className="mt-1 text-xs leading-6 text-muted">{t("signatureRole")}</p>
              </div>
              <div className="flex items-center gap-5 text-sm">
                {ELSEWHERE.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-ink-soft transition-colors hover:text-saffron"
                  >
                    <span className="link-underline">{t(item.key)}</span>
                    <ArrowUpRightIcon
                      size={13}
                      className="text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
