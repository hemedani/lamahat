import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/routing";
import type { DarametStats } from "@/lib/daramet";
import { formatNumber } from "@/lib/format";
import { DarametCustomAmount } from "@/components/support/DarametCustomAmount";
import { CornerFlourish } from "@/components/support/Ornament";
import {
  ArrowUpRightOrnamentIcon,
  CardStarIcon,
  CheckStarIcon,
  HeartStarIcon,
  ShieldIcon,
  SparkStarIcon,
} from "@/components/support/SupportIcons";

export interface DarametPanelCopy {
  kicker: string;
  title: string;
  body: string;
  amountsLabel: string;
  unit: string;
  directNote: string;
  howTitle: string;
  via: string;
  step1: string;
  step2: string;
  step3: string;
  trust1: string;
  trust2: string;
  trust3: string;
  statsTotal: string;
  statsSupporters: string;
  statsEmpty: string;
  pageCta: string;
  customLabel: string;
  customPlaceholder: string;
  customCta: string;
  customHint: string;
}

export interface DarametAmountOption {
  amount: number;
  /** Locale-formatted amount label, e.g. ۱۰۰٬۰۰۰. */
  label: string;
  /** WebIntent URL that opens Daramet with this amount pre-filled. */
  href: string;
}

interface DarametPanelProps {
  locale: Locale;
  copy: DarametPanelCopy;
  amounts: readonly DarametAmountOption[];
  stats: DarametStats | null;
  customHrefPrefix: string;
  minAmount: number;
  pageUrl: string;
}

/**
 * Daramet online-gateway panel for `/support`. Preset amount tiles are plain
 * links to Daramet's WebIntent flow (`?webintent&donate=<toman>`), so a click
 * lands directly on the payment page for that amount; a custom-amount form
 * does the same client-side. The right-hand slip explains the flow and shows
 * live totals from the read-only Daramet API when available.
 */
export function DarametPanel({
  locale,
  copy,
  amounts,
  stats,
  customHrefPrefix,
  minAmount,
  pageUrl,
}: DarametPanelProps) {
  const steps = [copy.step1, copy.step2, copy.step3];
  const trust = [copy.trust1, copy.trust2, copy.trust3];
  const hasStats = stats !== null && stats.totalTomans > 0;

  return (
    <div
      style={{ "--orbit": "var(--rose)" } as CSSProperties}
      className="relative overflow-hidden rounded-[2rem] border border-line bg-bg-elevated/70 p-7 md:p-10 lg:p-12"
    >
      <div
        className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full opacity-[0.14] blur-3xl"
        style={{ background: "var(--orbit)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -start-20 h-64 w-64 rounded-full bg-saffron opacity-[0.09] blur-3xl"
        aria-hidden="true"
      />
      <CornerFlourish
        corner="start"
        className="pointer-events-none absolute start-4 top-7 h-16 w-16 text-saffron/40"
      />
      <CornerFlourish
        corner="end"
        bottom
        className="pointer-events-none absolute bottom-4 end-4 h-16 w-16 text-saffron/30"
      />

      <div className="relative">
        <div className="max-w-2xl">
          <span className="chip-label inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[color:var(--orbit)]">
            <CardStarIcon size={14} />
            {copy.kicker}
          </span>
          <h3 className="mt-5 text-balance font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-medium leading-[var(--lead-subhead)] text-ink">
            {copy.title}
          </h3>
          <p className="mt-4 text-[0.95rem] leading-[var(--lead-body)] text-muted">{copy.body}</p>
        </div>

        <div className="mt-9 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Amount picker */}
          <div className="lg:col-span-7">
            <p className="text-[0.84rem] font-medium text-muted">{copy.amountsLabel}</p>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {amounts.map((option) => (
                <a
                  key={option.amount}
                  href={option.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="donate-amount group flex flex-col items-center justify-center gap-1 rounded-2xl border border-line bg-surface px-3 py-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[color:var(--orbit)] hover:shadow-[0_20px_44px_-26px_var(--orbit)]"
                >
                  <ArrowUpRightOrnamentIcon
                    size={13}
                    className="support-arrow absolute end-2.5 top-2.5 text-[color:var(--orbit)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span
                    dir="ltr"
                    className="font-display text-[clamp(1.1rem,2.1vw,1.42rem)] font-semibold leading-none tabular-nums text-ink"
                  >
                    {option.label}
                  </span>
                  <span className="text-[0.72rem] font-medium text-muted">{copy.unit}</span>
                </a>
              ))}
            </div>

            <DarametCustomAmount
              label={copy.customLabel}
              placeholder={copy.customPlaceholder}
              cta={copy.customCta}
              hint={copy.customHint}
              unit={copy.unit}
              hrefPrefix={customHrefPrefix}
              minAmount={minAmount}
              locale={locale}
            />

            <p className="mt-4 flex items-start gap-2.5 text-[0.85rem] leading-[var(--lead-body)] text-faint">
              <SparkStarIcon size={14} className="mt-1 shrink-0 text-saffron" />
              {copy.directNote}
            </p>
          </div>

          {/* How it works slip */}
          <div className="lg:col-span-5">
            <div className="donate-slip flex h-full flex-col rounded-[1.6rem] border border-line p-6 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <span className="chip-label inline-flex items-center gap-2 text-ink-soft">
                  <SparkStarIcon size={14} className="text-[color:var(--orbit)]" />
                  {copy.howTitle}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-elevated px-3 py-1 text-[0.7rem] font-semibold text-[color:var(--orbit)]">
                  <ShieldIcon size={12} />
                  {copy.via}
                </span>
              </div>

              <ol className="mt-6 space-y-5">
                {steps.map((step, index) => (
                  <li key={index} className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[color:color-mix(in_srgb,var(--orbit)_40%,var(--line))] bg-bg-elevated font-display text-[0.72rem] font-semibold tabular-nums text-[color:var(--orbit)]">
                      {formatNumber(index + 1, locale)}
                    </span>
                    <p className="text-[0.92rem] leading-[var(--lead-body)] text-ink-soft">{step}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-dashed border-line pt-5">
                {trust.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-elevated px-3 py-1 text-[0.72rem] font-medium text-ink-soft"
                  >
                    <CheckStarIcon size={12} className="text-[color:var(--orbit)]" />
                    {item}
                  </span>
                ))}
              </div>

              {stats !== null ? (
                <div className="mt-5 border-t border-dashed border-line pt-5">
                  {hasStats ? (
                    <dl className="grid grid-cols-2 gap-4">
                      <div>
                        <dt className="text-[0.74rem] font-medium text-muted">{copy.statsTotal}</dt>
                        <dd className="mt-1.5 flex flex-wrap items-baseline gap-1.5 font-display text-[clamp(1.15rem,2vw,1.4rem)] font-semibold leading-none tabular-nums text-ink">
                          <span>{formatNumber(stats.totalTomans, locale)}</span>
                          <span className="text-[0.72rem] font-medium text-muted">{copy.unit}</span>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[0.74rem] font-medium text-muted">
                          {copy.statsSupporters}
                        </dt>
                        <dd className="mt-1.5 font-display text-[clamp(1.15rem,2vw,1.4rem)] font-semibold leading-none tabular-nums text-ink">
                          {formatNumber(stats.count, locale)}
                        </dd>
                      </div>
                    </dl>
                  ) : (
                    <p className="flex items-start gap-2.5 text-[0.88rem] leading-[var(--lead-body)] text-muted">
                      <HeartStarIcon size={16} className="mt-1 shrink-0 text-[color:var(--orbit)]" />
                      {copy.statsEmpty}
                    </p>
                  )}
                </div>
              ) : null}

              <a
                href={pageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-auto inline-flex w-fit items-center gap-2 pt-6 text-[0.82rem] font-semibold text-[color:var(--orbit)] underline-offset-4 hover:underline"
              >
                {copy.pageCta}
                <ArrowUpRightOrnamentIcon size={14} className="support-arrow" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
