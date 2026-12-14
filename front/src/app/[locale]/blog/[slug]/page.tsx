import type { Metadata } from "next";
import Image from "next/image";
import { Fragment } from "react";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { getBlogPostBySlug } from "@/lib/actions";
import {
  estimateReadingMinutes,
  formatPublishedDate,
  localize,
  postCoverSource,
  postTopic,
} from "@/lib/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const activeLocale = locale as Locale;
  const [postResult, t] = await Promise.all([
    getBlogPostBySlug(slug),
    getTranslations({ locale: activeLocale, namespace: "post" }),
  ]);
  const post = postResult.success ? postResult.body : null;
  const title = post ? localize(post.title, activeLocale) : t("contentsNote");
  const description = post ? localize(post.summary, activeLocale) : "";
  return {
    title,
    description: description || undefined,
    openGraph: {
      type: "article",
      title,
      description: description || undefined,
    },
  };
}

function ArticleBody({ content }: { content: string }) {
  const blocks = content
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div className="article-body">
      {blocks.map((block, index) => {
        const code = block.match(/^```[\w-]*\n([\s\S]*?)\n```$/);
        if (code) {
          return (
            <pre key={`code-${index}`}>
              <code>{code[1]}</code>
            </pre>
          );
        }

        const heading = block.match(/^(#{2,3})\s+(.+)$/);
        if (heading) {
          const title = heading[2];
          return heading[1].length === 2
            ? <h2 key={`heading-${index}`}>{title}</h2>
            : <h3 key={`subheading-${index}`}>{title}</h3>;
        }

        const lines = block.split("\n");
        if (lines.every((line) => /^[-*]\s+/.test(line))) {
          return (
            <ul key={`list-${index}`}>
              {lines.map((line, lineIndex) => (
                <li key={`list-${index}-${lineIndex}`}>{line.replace(/^[-*]\s+/, "")}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={`paragraph-${index}`}>
            {lines.map((line, lineIndex) => (
              <Fragment key={`line-${index}-${lineIndex}`}>
                {line}
                {lineIndex < lines.length - 1 ? <br /> : null}
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const activeLocale = locale as Locale;
  setRequestLocale(activeLocale);

  const [postResult, t, blogT, commonT] = await Promise.all([
    getBlogPostBySlug(slug),
    getTranslations({ locale: activeLocale, namespace: "post" }),
    getTranslations({ locale: activeLocale, namespace: "blog" }),
    getTranslations({ locale: activeLocale, namespace: "common" }),
  ]);
  const post = postResult.success ? postResult.body : null;
  if (!post) notFound();

  const title = localize(post.title, activeLocale) || post.slug;
  const summary = localize(post.summary, activeLocale);
  const body = localize(post.body, activeLocale);
  const category = postTopic(post, activeLocale, blogT("fallbackTopic"));
  const date = formatPublishedDate(post.publishedAt, activeLocale);
  const readingMinutes = estimateReadingMinutes(body);
  const imageSource = postCoverSource(post.coverImage);

  return (
    <main id="main-content" className="article-page page-width">
      <div className="article-breadcrumb">
        <Link href="/blog" className="article-breadcrumb__back">
          <span aria-hidden="true">←</span>
          <span>{t("backToJournal")}</span>
        </Link>
        <span className="article-breadcrumb__separator" aria-hidden="true">/</span>
        <span>{category}</span>
      </div>

      <article>
        <header className="article-header">
          <div className="article-header__meta">
            <span className="article-topic">{category}</span>
            {date ? <time dateTime={post.publishedAt}>{date}</time> : null}
            <span>{readingMinutes} {blogT("minuteRead")}</span>
          </div>
          <h1>{title}</h1>
          {summary ? <p className="article-header__summary">{summary}</p> : null}
          <div className="article-byline">
            <span className="article-byline__mark" aria-hidden="true">✳</span>
            <span>
              <small>{t("by")}</small>
              <strong>{commonT("fullName")}</strong>
            </span>
            {date ? <span className="article-byline__date">{t("published")} · {date}</span> : null}
          </div>
        </header>

        <div className="article-cover" role="img" aria-label={title}>
          {imageSource ? (
            <Image
              src={imageSource}
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 1100px"
              unoptimized
              className="article-cover__image"
            />
          ) : (
            <div className="article-cover__art" aria-hidden="true">
              <span className="article-cover__art-ring" />
              <span className="article-cover__art-symbol">L.</span>
              <span className="article-cover__art-caption">{t("contentsNote")}</span>
            </div>
          )}
          <span className="article-cover__issue">LAMAHAT / {String(post.slug.length).padStart(2, "0")}</span>
        </div>

        {body ? (
          <ArticleBody content={body} />
        ) : (
          <div className="article-body article-body--empty">
            <p>{t("contentsNote")}</p>
          </div>
        )}

        {post.tags?.length ? (
          <ul className="article-tags" aria-label={blogT("allTopics")}>
            {post.tags.map((tag) => <li key={tag._id ?? tag.slug ?? tag.name}>{tag.name}</li>)}
          </ul>
        ) : null}
      </article>

      <aside className="article-next-step">
        <div className="article-next-step__symbol" aria-hidden="true">✳</div>
        <div>
          <p className="eyebrow">{t("supportPrompt")}</p>
          <Link href="/support" className="text-link">
            <span>{t("supportLink")}</span>
            <span className="text-link__arrow" aria-hidden="true">↗</span>
          </Link>
        </div>
      </aside>
    </main>
  );
}
