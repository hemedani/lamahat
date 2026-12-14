import type { CSSProperties } from "react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { Glimpse } from "@/types/content";
import { padIndex } from "@/lib/format";
import { OrbitBadge } from "@/components/blog/OrbitBadge";
import { Sigil } from "@/components/blog/Sigil";
import { ArrowIcon, ClockIcon } from "@/components/ui/icons";

interface GlimpseCardProps {
  glimpse: Glimpse;
  locale: Locale;
  index: number;
  variant?: "feature" | "compact";
  /** Pre-formatted "N min read" label for this locale. */
  minReadLabel: string;
  /** Pre-translated "Read glimpse" label. */
  readLabel: string;
}

export function GlimpseCard({
  glimpse,
  locale,
  index,
  variant = "compact",
  minReadLabel,
  readLabel,
}: GlimpseCardProps) {
  const style = { "--orbit": `var(${glimpse.orbit.accentVar})` } as CSSProperties;
  const href = `/blog/${glimpse.slug}`;

  if (variant === "feature") {
    return (
      <article style={style} className="glimpse-card group h-full min-h-[440px] justify-between p-7 md:p-9">
        <div className="relative z-10 flex items-start justify-between gap-4">
          <OrbitBadge orbit={glimpse.orbit} locale={locale} size="md" />
          <span className="font-mono text-xs tracking-[0.2em] text-faint">{padIndex(index)}</span>
        </div>

        {/* sigil watermark */}
        <div className="sigil-frame pointer-events-none absolute -end-8 top-14 h-56 w-56 opacity-85 sm:-end-4 sm:h-72 sm:w-72">
          <Sigil seed={glimpse.slug} orbit={glimpse.orbit} count={13} />
        </div>

        <div className="relative z-10 mt-28 max-w-[86%] sm:max-w-[68%]">
          <h3 className="text-balance font-display text-[clamp(1.8rem,3vw,2.5rem)] font-medium leading-[1.22] text-ink transition-colors duration-300 group-hover:text-[color:var(--orbit)]">
            {glimpse.title}
          </h3>
          <p className="mt-4 line-clamp-3 text-[0.95rem] leading-8 text-muted">{glimpse.summary}</p>
        </div>

        <div className="relative z-10 mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <div className="flex items-center gap-4 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon size={14} />
              {minReadLabel}
            </span>
            <span className="hidden font-mono text-[0.66rem] tracking-wider text-faint sm:inline">
              #{padIndex(index)}
            </span>
          </div>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors group-hover:text-[color:var(--orbit)]">
            {readLabel}
            <ArrowIcon size={15} className="arrow-slide dir-flip" />
          </span>
        </div>

        <Link href={href} className="absolute inset-0 z-20 rounded-[1.5rem]" aria-label={glimpse.title} />
      </article>
    );
  }

  return (
    <article style={style} className="glimpse-card group h-full min-h-[248px] justify-between p-5 sm:p-6">
      <div className="sigil-frame pointer-events-none absolute -end-5 -top-3 h-28 w-28 opacity-70">
        <Sigil seed={glimpse.slug} orbit={glimpse.orbit} count={9} framed={false} />
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3">
        <OrbitBadge orbit={glimpse.orbit} locale={locale} />
        <span className="font-mono text-[0.66rem] tracking-[0.18em] text-faint">{padIndex(index)}</span>
      </div>

      <div className="relative z-10 mt-10 pe-4">
        <h3 className="text-balance font-display text-[1.3rem] font-medium leading-[1.32] text-ink transition-colors duration-300 group-hover:text-[color:var(--orbit)]">
          {glimpse.title}
        </h3>
        <p className="mt-2.5 line-clamp-2 text-[0.83rem] leading-7 text-muted">{glimpse.summary}</p>
      </div>

      <div className="relative z-10 mt-6 flex items-center justify-between border-t border-line pt-4 text-[0.72rem] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <ClockIcon size={13} />
          {minReadLabel}
        </span>
        <ArrowIcon size={15} className="arrow-slide dir-flip text-ink-soft transition-colors group-hover:text-[color:var(--orbit)]" />
      </div>

      <Link href={href} className="absolute inset-0 z-20 rounded-[1.5rem]" aria-label={glimpse.title} />
    </article>
  );
}
