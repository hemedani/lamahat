import { ArrowUpRightIcon, SparkIcon } from "@/components/ui/icons";
import PostExplorer from "@/components/blog/post-explorer";
import { getBlogPosts } from "@/lib/actions";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const activeLocale = locale as Locale;
  setRequestLocale(activeLocale);

  const [t, blogT, commonT] = await Promise.all([
    getTranslations({ locale: activeLocale, namespace: "home" }),
    getTranslations({ locale: activeLocale, namespace: "blog" }),
    getTranslations({ locale: activeLocale, namespace: "common" }),
  ]);
  const postsResult = await getBlogPosts(3);
  const posts = postsResult.success ? postsResult.body : [];

  const topics = [
    {
      kicker: t("topicOneKicker"),
      title: t("topicOneTitle"),
      body: t("topicOneBody"),
      symbol: "↗",
    },
    {
      kicker: t("topicTwoKicker"),
      title: t("topicTwoTitle"),
      body: t("topicTwoBody"),
      symbol: "✳",
    },
    {
      kicker: t("topicThreeKicker"),
      title: t("topicThreeTitle"),
      body: t("topicThreeBody"),
      symbol: "◌",
    },
  ];

  return (
    <main id="main-content" className="home-page">
      <section className="home-hero page-width" aria-labelledby="home-title">
        <div className="home-hero__copy">
          <p className="eyebrow home-hero__eyebrow">
            <span className="eyebrow__spark" aria-hidden="true"><SparkIcon size={16} /></span>
            {t("eyebrow")}
          </p>
          <h1 id="home-title" className="home-hero__title">
            <span>{t("headlineLineOne")}</span>
            <span className="home-hero__title-accent">{t("headlineLineTwo")}</span>
          </h1>
          <p className="home-hero__intro">{t("intro")}</p>
          <div className="home-hero__actions">
            <Link href="/blog" className="button button--ink">
              <span>{t("primaryCta")}</span>
              <ArrowUpRightIcon className="button__icon" size={18} />
            </Link>
            <Link href="/support" className="button button--quiet">
              <span>{t("secondaryCta")}</span>
              <span className="button__arrow" aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="home-hero__byline">
            <span className="home-hero__byline-rule" aria-hidden="true" />
            <span>
              <strong>{commonT("fullName")}</strong>
              <small>{commonT("role")}</small>
            </span>
          </div>
        </div>

        <div className="home-hero__art-wrap">
          <div
            className="hero-scene"
            role="img"
            aria-label={t("sceneAccessible")}
            dir={activeLocale === "en" ? "ltr" : "rtl"}
          >
            <div className="hero-scene__grain" />
            <div className="hero-scene__topline">
              <span>{t("sceneEyebrow")}</span>
              <span>{t("sceneStamp")}</span>
            </div>
            <div className="hero-scene__orbit hero-scene__orbit--outer" />
            <div className="hero-scene__orbit hero-scene__orbit--middle" />
            <div className="hero-scene__orbit hero-scene__orbit--inner" />
            <div className="hero-scene__crosshair" />
            <div className="hero-scene__core">
              <SparkIcon size={34} />
              <span>{t("sceneCore")}</span>
              <small>LMH / 01</small>
            </div>
            <span className="hero-scene__node hero-scene__node--one">{t("sceneOrbitOne")}</span>
            <span className="hero-scene__node hero-scene__node--two">{t("sceneOrbitTwo")}</span>
            <span className="hero-scene__node hero-scene__node--three">{t("sceneOrbitThree")}</span>
            <span className="hero-scene__project hero-scene__project--lesan">LESAN</span>
            <span className="hero-scene__project hero-scene__project--hawra">HAWRA</span>
            <span className="hero-scene__project hero-scene__project--pejvak">PEJVAK</span>
            <span className="hero-scene__coordinate">IDEAS / 01<br />TOOLS / 03</span>
            <span className="hero-scene__note">{t("sceneCaption")}</span>
          </div>
          <div className="home-hero__art-caption">
            <span className="home-hero__art-caption-dot" aria-hidden="true" />
            <span>{t("projectsEyebrow")}</span>
            <span className="home-hero__art-caption-rule" />
            <span>Lesan · Hawra · Pejvak</span>
          </div>
        </div>
      </section>

      <section className="idea-section page-width" id="themes" aria-labelledby="ideas-title">
        <div className="section-heading section-heading--wide">
          <div className="section-heading__index">
            <span>01</span>
            <span className="section-heading__index-line" />
            <span>{t("focusEyebrow")}</span>
          </div>
          <div className="section-heading__copy">
            <h2 id="ideas-title">{t("focusTitle")}</h2>
            <p>{t("focusIntro")}</p>
          </div>
        </div>

        <div className="idea-grid">
          {topics.map((topic, index) => (
            <article className={`idea-card idea-card--${index + 1}`} key={topic.kicker}>
              <div className="idea-card__topline">
                <span>{topic.kicker}</span>
                <span className="idea-card__symbol" aria-hidden="true">{topic.symbol}</span>
              </div>
              <h3>{topic.title}</h3>
              <p>{topic.body}</p>
              <span className="idea-card__index" aria-hidden="true">0{index + 1}</span>
              <span className="idea-card__orbit" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="journal-section" id="journal" aria-labelledby="journal-title">
        <div className="page-width">
          <div className="section-heading section-heading--journal">
            <div>
              <p className="eyebrow"><span className="eyebrow__dot" />{t("journalEyebrow")}</p>
              <h2 id="journal-title">{t("journalTitle")}</h2>
              <p className="section-heading__description">{t("journalIntro")}</p>
            </div>
            <Link href="/blog" className="text-link journal-section__all">
              <span>{t("viewAll")}</span>
              <ArrowUpRightIcon className="text-link__icon" size={17} />
            </Link>
          </div>
          <PostExplorer
            posts={posts}
            locale={activeLocale}
            copy={{
              searchLabel: blogT("searchLabel"),
              searchPlaceholder: blogT("searchPlaceholder"),
              allTopics: blogT("allTopics"),
              resultCount: blogT("resultCount"),
              fallbackTopic: blogT("fallbackTopic"),
              readMore: blogT("readMore"),
              minuteRead: blogT("minuteRead"),
              emptyTitle: blogT("emptyTitle"),
              emptyBody: blogT("emptyBody"),
              emptyAction: blogT("emptyAction"),
              emptyHref: "/support",
              noResultsTitle: blogT("noResultsTitle"),
              noResultsBody: blogT("noResultsBody"),
              clearFilters: blogT("clearFilters"),
            }}
          />
        </div>
      </section>

      <section className="manifesto-section page-width" aria-labelledby="manifesto-title">
        <div className="manifesto-panel">
          <div className="manifesto-panel__orb" aria-hidden="true">
            <span className="manifesto-panel__orb-ring" />
            <span className="manifesto-panel__orb-star">✳</span>
            <span className="manifesto-panel__orb-word">OPEN</span>
          </div>
          <div className="manifesto-panel__copy">
            <p className="eyebrow eyebrow--light"><span className="eyebrow__dot" />{t("manifestoEyebrow")}</p>
            <h2 id="manifesto-title">{t("manifestoTitle")}</h2>
            <p>{t("manifestoBody")}</p>
            <Link href="/support" className="button button--lime">
              <span>{t("manifestoLink")}</span>
              <ArrowUpRightIcon className="button__icon" size={18} />
            </Link>
          </div>
          <div className="manifesto-panel__index" aria-hidden="true">02<br /><span>OPEN</span></div>
        </div>
      </section>

      <section className="projects-section page-width" aria-labelledby="projects-title">
        <div className="projects-section__copy">
          <p className="eyebrow"><span className="eyebrow__dot" />{t("projectsEyebrow")}</p>
          <h2 id="projects-title">{t("projectsTitle")}</h2>
          <p>{t("projectsIntro")}</p>
        </div>
        <div className="projects-list" aria-label="Lamahat open-source projects">
          <span className="projects-list__item"><span>01</span>Lesan</span>
          <span className="projects-list__item"><span>02</span>Hawra</span>
          <span className="projects-list__item"><span>03</span>Pejvak</span>
        </div>
      </section>
    </main>
  );
}
