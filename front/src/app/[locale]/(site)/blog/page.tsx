import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { isOrbitSlug } from "@/content/orbits";
import type { Locale } from "@/i18n/routing";
import { getGlimpses, toAtlasGlimpses } from "@/lib/content";
import { AtlasExplorer } from "@/components/atlas/AtlasExplorer";
import { OrbitGlyph } from "@/components/blog/OrbitGlyph";
import { Reveal } from "@/components/ui/Reveal";
import type { OrbitSlug } from "@/types/content";

interface AtlasPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ orbit?: string | string[] }>;
}

export async function generateMetadata({ params }: AtlasPageProps): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const t = await getTranslations({ locale: typedLocale, namespace: "atlas" });
  const home = await getTranslations({ locale: typedLocale, namespace: "home" });
  const title = t("title");
  const description = t("intro");
  const prefix = typedLocale === "fa" ? "" : `/${typedLocale}`;
  return {
    title,
    description,
    alternates: {
      canonical: `${prefix}/blog`,
      languages: {
        fa: "/blog",
        en: "/en/blog",
        ar: "/ar/blog",
      },
    },
    openGraph: {
      title: `${title} · ${home("atlasEyebrow")}`,
      description,
      type: "website",
      locale: typedLocale,
    },
  };
}

export default async function AtlasPage({ params, searchParams }: AtlasPageProps) {
  const { locale } = await params;
  const { orbit } = await searchParams;
  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);

  const t = await getTranslations({ locale: typedLocale, namespace: "atlas" });
  const glimpses = await getGlimpses(typedLocale);
  const atlasGlimpses = toAtlasGlimpses(glimpses, typedLocale);
  const requestedOrbit = Array.isArray(orbit) ? orbit[0] : orbit;
  const initialOrbit: OrbitSlug | "all" =
    requestedOrbit && isOrbitSlug(requestedOrbit) ? requestedOrbit : "all";

  return (
    <main id="main-content">
      <section className="relative overflow-hidden pb-8 pt-32 md:pb-12 md:pt-40">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] opacity-70"
          style={{
            background:
              "radial-gradient(50% 80% at 50% 0%, color-mix(in srgb, var(--iris) 14%, transparent), transparent 70%)",
          }}
          aria-hidden="true"
        />
        <OrbitGlyph
          glyph="shamse"
          size={460}
          className="animate-spin-slow pointer-events-none absolute -end-32 top-16 -z-10 text-saffron opacity-[0.05]"
        />

        <div className="container-page">
          <Reveal className="max-w-3xl">
            <span className="eyebrow">{t("eyebrow")}</span>
            <h1 className="mt-5 text-balance font-display text-[clamp(2.8rem,6.4vw,5.2rem)] font-medium leading-[1.05] text-ink">
              {t("title")}
            </h1>
            <p className="mt-6 max-w-2xl text-[1rem] leading-8 text-muted md:text-[1.05rem]">
              {t("intro")}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-page pb-10">
        <Reveal delay={80}>
          <AtlasExplorer glimpses={atlasGlimpses} initialOrbit={initialOrbit} />
        </Reveal>
      </section>
    </main>
  );
}
