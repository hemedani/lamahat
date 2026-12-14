"use client";

import Image from "next/image";
import { useId, useMemo, useState } from "react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { BlogPostDTO } from "@/lib/api";
import {
  estimateReadingMinutes,
  formatPublishedDate,
  localize,
  postCoverSource,
  postSearchText,
  postTopic,
} from "@/lib/content";

export interface PostExplorerCopy {
  searchLabel: string;
  searchPlaceholder: string;
  allTopics: string;
  resultCount: string;
  fallbackTopic: string;
  readMore: string;
  minuteRead: string;
  emptyTitle: string;
  emptyBody: string;
  emptyAction: string;
  emptyHref: "/" | "/blog" | "/support";
  noResultsTitle: string;
  noResultsBody: string;
  clearFilters: string;
}

interface PostExplorerProps {
  posts: BlogPostDTO[];
  locale: Locale;
  copy: PostExplorerCopy;
  interactive?: boolean;
}

function PostArtwork({ index }: { index: number }) {
  const artwork = index % 3;
  const symbol = ["L.", "↗", "∞"][artwork];

  return (
    <div className={`post-art post-art--${artwork}`} aria-hidden="true">
      <span className="post-art__label">LAMAHAT / FIELD NOTE</span>
      <span className="post-art__symbol">{symbol}</span>
      <span className="post-art__ring post-art__ring--one" />
      <span className="post-art__ring post-art__ring--two" />
      <span className="post-art__grain" />
      <span className="post-art__number">0{(index % 9) + 1}</span>
    </div>
  );
}

function PostCard({
  post,
  index,
  locale,
  copy,
  featured,
}: {
  post: BlogPostDTO;
  index: number;
  locale: Locale;
  copy: PostExplorerCopy;
  featured: boolean;
}) {
  const title = localize(post.title, locale) || post.slug;
  const summary = localize(post.summary, locale);
  const topic = postTopic(post, locale, copy.fallbackTopic);
  const date = formatPublishedDate(post.publishedAt, locale);
  const readingMinutes = estimateReadingMinutes(localize(post.body, locale));
  const imageSource = postCoverSource(post.coverImage);

  return (
    <article className={`post-card${featured ? " post-card--featured" : ""}`}>
      <Link
        href={`/blog/${encodeURIComponent(post.slug)}`}
        className="post-card__link"
        aria-label={`${copy.readMore}: ${title}`}
      >
        <div className="post-card__visual">
          {imageSource ? (
            <Image
              src={imageSource}
              alt=""
              fill
              sizes={featured ? "(max-width: 760px) 100vw, 50vw" : "(max-width: 760px) 100vw, 33vw"}
              unoptimized
              className="post-card__image"
            />
          ) : (
            <PostArtwork index={index} />
          )}
          <span className="post-card__index">NOTE / {String(index + 1).padStart(2, "0")}</span>
          <span className="post-card__read-time">
            {readingMinutes} {copy.minuteRead}
          </span>
        </div>
        <div className="post-card__content">
          <div className="post-card__meta">
            <span className="post-card__topic">{topic}</span>
            {date ? <time dateTime={post.publishedAt}>{date}</time> : null}
          </div>
          <h3>{title}</h3>
          {summary ? <p className="post-card__summary">{summary}</p> : null}
          <span className="post-card__read-more">
            <span>{copy.readMore}</span>
            <span className="post-card__arrow" aria-hidden="true">↗</span>
          </span>
        </div>
      </Link>
    </article>
  );
}

export default function PostExplorer({
  posts,
  locale,
  copy,
  interactive = false,
}: PostExplorerProps) {
  const searchId = useId();
  const [query, setQuery] = useState("");
  const [activeTopic, setActiveTopic] = useState("");

  const topics = useMemo(() => {
    const allTopics = posts.flatMap((post) => [
      localize(post.category?.name, locale),
      ...(post.tags?.map((tag) => tag.name) ?? []),
    ]).filter(Boolean);
    return Array.from(new Set(allTopics));
  }, [locale, posts]);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase(locale);
    return posts.filter((post) => {
      const matchesQuery = !normalizedQuery || postSearchText(post, locale).includes(normalizedQuery);
      const labels = [
        localize(post.category?.name, locale),
        ...(post.tags?.map((tag) => tag.name) ?? []),
      ];
      const matchesTopic = !activeTopic || labels.includes(activeTopic);
      return matchesQuery && matchesTopic;
    });
  }, [activeTopic, locale, posts, query]);

  if (posts.length === 0) {
    return (
      <div className="notebook-empty">
        <div className="notebook-empty__mark" aria-hidden="true">✳</div>
        <div className="notebook-empty__copy">
          <h3>{copy.emptyTitle}</h3>
          <p>{copy.emptyBody}</p>
          <Link href={copy.emptyHref} className="text-link">
            <span>{copy.emptyAction}</span>
            <span className="text-link__arrow" aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="post-explorer">
      {interactive ? (
        <div className="post-explorer__controls">
          <div className="journal-search">
            <label htmlFor={searchId}>{copy.searchLabel}</label>
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
              placeholder={copy.searchPlaceholder}
              autoComplete="off"
            />
            <span className="journal-search__glyph" aria-hidden="true">⌕</span>
          </div>
          <div className="topic-filter" role="group" aria-label={copy.allTopics}>
            <button
              type="button"
              className={`topic-filter__button${activeTopic === "" ? " is-active" : ""}`}
              aria-pressed={activeTopic === ""}
              onClick={() => setActiveTopic("")}
            >
              {copy.allTopics}
            </button>
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                className={`topic-filter__button${activeTopic === topic ? " is-active" : ""}`}
                aria-pressed={activeTopic === topic}
                onClick={() => setActiveTopic(activeTopic === topic ? "" : topic)}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {copy.resultCount.replace("{count}", String(filteredPosts.length))}
      </p>

      {filteredPosts.length > 0 ? (
        <div className={`post-grid${interactive ? " post-grid--archive" : " post-grid--preview"}`}>
          {filteredPosts.map((post, index) => (
            <PostCard
              key={post._id ?? post.slug}
              post={post}
              index={index}
              locale={locale}
              copy={copy}
              featured={!interactive && index === 0}
            />
          ))}
        </div>
      ) : (
        <div className="notebook-empty notebook-empty--filtered">
          <div className="notebook-empty__mark" aria-hidden="true">⌕</div>
          <div className="notebook-empty__copy">
            <h3>{copy.noResultsTitle}</h3>
            <p>{copy.noResultsBody}</p>
            <button
              type="button"
              className="text-link text-link--button"
              onClick={() => {
                setQuery("");
                setActiveTopic("");
              }}
            >
              <span>{copy.clearFilters}</span>
              <span className="text-link__arrow" aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
