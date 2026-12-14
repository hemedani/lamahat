"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import type { Heading } from "@/lib/markdown";
import { CheckIcon, CopyIcon } from "@/components/ui/icons";

interface ReadingRailProps {
  headings: Heading[];
}

/**
 * Guided reading: fixed top progress thread, active-section wayfinding, and a
 * copy-link button. Scroll work is rAF-throttled and listener cleanup is strict.
 */
export function ReadingRail({ headings }: ReadingRailProps) {
  const t = useTranslations("article");
  const tc = useTranslations("common");
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");
  const [copied, setCopied] = useState(false);
  const frame = useRef<number | null>(null);
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    const update = () => {
      frame.current = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);

      if (headings.length > 0) {
        let current = headings[0].id;
        for (const heading of headings) {
          const element = document.getElementById(heading.id);
          if (!element) continue;
          if (element.getBoundingClientRect().top <= 160) current = heading.id;
        }
        setActiveId(current);
      }
    };

    const onScroll = () => {
      if (frame.current === null) {
        frame.current = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame.current !== null) window.cancelAnimationFrame(frame.current);
    };
  }, [headings]);

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    };
  }, []);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const percent = Math.round(progress * 100);

  return (
    <>
      {/* Fixed top thread */}
      <div className="reading-progress-track" aria-hidden="true">
        <div
          className="reading-progress-bar"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Desktop rail */}
      <aside aria-label={t("railLabel")} className="sticky top-28 hidden lg:block">
        <div className="rounded-[1.5rem] border border-line bg-surface p-5">
          {headings.length > 0 ? (
            <>
              <p className="eyebrow eyebrow-no-rule text-[0.62rem]">{t("toc")}</p>
              <nav className="mt-3 flex flex-col" aria-label={t("toc")}>
                {headings.map((heading) => (
                  <a
                    key={heading.id}
                    href={`#${heading.id}`}
                    className="toc-link"
                    data-active={activeId === heading.id ? "true" : "false"}
                    data-level={heading.level}
                  >
                    {heading.text}
                  </a>
                ))}
              </nav>
              <div className="my-4 h-px w-full bg-line" />
            </>
          ) : null}

          <div className="flex items-center justify-between text-[0.7rem] text-muted">
            <span>{t("progress")}</span>
            <span className="font-mono text-[0.68rem] text-ink-soft">{percent}%</span>
          </div>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-surface-strong" aria-hidden="true">
            <div
              className="h-full rounded-full bg-gradient-to-r from-saffron to-turquoise transition-[width] duration-150"
              style={{ width: `${percent}%` }}
            />
          </div>

          <button
            type="button"
            onClick={copyLink}
            className="mt-4 flex w-full items-center justify-between rounded-full border border-line px-4 py-2.5 text-xs font-medium text-ink-soft transition-colors hover:border-line-strong hover:text-ink"
          >
            <span>{copied ? tc("copied") : tc("copyLink")}</span>
            {copied ? (
              <CheckIcon size={15} className="text-turquoise" />
            ) : (
              <CopyIcon size={15} />
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
