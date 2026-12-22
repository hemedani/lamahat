/**
 * BluBank transfer card — a decorative, physical-looking bank card shown beside
 * the copyable card / Sheba fields in the donate panel.
 *
 * It always lays out LTR like a real bank card and stays dark in both themes
 * (a dark card reads on the parchment "Manuscript" theme too), with quiet
 * orbit arcs and star beads echoing the Observatory. The card is purely
 * presentational: the accessible, copyable values live in `CopyField`.
 */

interface BankCardProps {
  bank: string;
  caption: string;
  holder: string;
  groups: readonly string[];
  className?: string;
}

const STAR_BEADS: ReadonlyArray<{ x: number; y: number; r: number; o: number }> = [
  { x: 306, y: 74, r: 1.2, o: 0.55 },
  { x: 392, y: 86, r: 1, o: 0.45 },
  { x: 322, y: 128, r: 0.9, o: 0.4 },
  { x: 384, y: 186, r: 1.3, o: 0.55 },
  { x: 252, y: 58, r: 0.9, o: 0.4 },
  { x: 404, y: 138, r: 0.8, o: 0.35 },
];

export function BankCard({ bank, caption, holder, groups, className = "" }: BankCardProps) {
  const latinWordmark = /[A-Za-z]/.test(bank);

  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className={`bank-card relative mx-auto aspect-[1.586/1] w-full max-w-[430px] overflow-hidden ${className}`.trim()}
    >
      {/* Orbit arcs + star beads sweeping in from the bottom-right corner */}
      <svg
        viewBox="0 0 430 271"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="rgba(246, 240, 227, 0.13)" strokeWidth="1">
          <circle cx="430" cy="271" r="78" />
          <circle cx="430" cy="271" r="116" strokeDasharray="2.5 9" />
          <circle cx="430" cy="271" r="154" strokeDasharray="1.5 9" opacity="0.8" />
        </g>
        <g transform="translate(358 148) scale(0.72)" fill="rgba(232, 182, 101, 0.5)">
          <path d="M0-8.6c.8 5.4 3.2 7.8 8.6 8.6-5.4.8-7.8 3.2-8.6 8.6-.8-5.4-3.2-7.8-8.6-8.6 5.4-.8 7.8-3.2 8.6-8.6Z" />
        </g>
        {STAR_BEADS.map((star) => (
          <circle
            key={`${star.x}-${star.y}`}
            cx={star.x}
            cy={star.y}
            r={star.r}
            fill={`rgba(246, 240, 227, ${star.o})`}
          />
        ))}
      </svg>

      <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-6 md:p-7">
        {/* Wordmark + contactless mark */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <span className="bank-card-mark inline-flex h-6 w-6 items-center justify-center rounded-full sm:h-7 sm:w-7">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="sm:h-[14px] sm:w-[14px]"
              >
                <path d="M12 3c.8 5.4 3.2 7.8 8.6 8.6-5.4.8-7.8 3.2-8.6 8.6-.8-5.4-3.2-7.8-8.6-8.6 5.4-.8 7.8-3.2 8.6-8.6Z" />
              </svg>
            </span>
            <span
              className={`text-[0.98rem] leading-none text-[color:var(--blu-ink)] sm:text-[1.08rem] ${
                latinWordmark ? "font-display font-semibold tracking-tight" : "font-arabic font-bold"
              }`}
            >
              {bank}
            </span>
          </div>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="mt-0.5 h-[19px] w-[19px] text-[color:var(--blu-ink-soft)] sm:h-[22px] sm:w-[22px]"
            aria-hidden="true"
          >
            <path d="M8.6 8.2a6.6 6.6 0 0 1 0 7.6" />
            <path d="M11.4 6.6a10.2 10.2 0 0 1 0 10.8" />
            <path d="M14.2 5a13.8 13.8 0 0 1 0 14" />
          </svg>
        </div>

        {/* Chip + caption */}
        <div className="flex items-center justify-between gap-3">
          <svg
            viewBox="0 0 46 34"
            fill="none"
            aria-hidden="true"
            className="h-[27px] w-[37px] sm:h-[34px] sm:w-[46px]"
          >
            <defs>
              <linearGradient id="bankChipGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f9dfa6" />
                <stop offset="0.48" stopColor="#dfae5c" />
                <stop offset="1" stopColor="#a36f28" />
              </linearGradient>
            </defs>
            <rect
              x="1"
              y="1"
              width="44"
              height="32"
              rx="7"
              fill="url(#bankChipGrad)"
              stroke="rgba(82, 55, 18, 0.55)"
            />
            <rect x="15" y="10" width="16" height="14" rx="3.5" stroke="rgba(82, 55, 18, 0.5)" />
            <path
              d="M15 1v9M31 1v9M15 24v9M31 24v9M1 11h14M31 11h14M1 23h14M31 23h14"
              stroke="rgba(82, 55, 18, 0.45)"
            />
            <path d="M12 6.5 13.4 3h19.2L34 6.5Z" fill="rgba(255, 255, 255, 0.16)" />
          </svg>
          <span className="font-display text-[0.68rem] font-medium text-[color:var(--blu-ink-soft)] sm:text-[0.74rem]">
            {caption}
          </span>
        </div>

        {/* Card number + holder + currency */}
        <div>
          <p className="bank-card-number font-mono text-[clamp(0.9rem,3.9vw,1.5rem)] font-medium leading-none tracking-[0.04em]">
            {groups.join(" ")}
          </p>
          <div className="mt-2.5 flex items-center justify-between gap-3 sm:mt-3.5">
            <span className="font-arabic text-[0.76rem] font-semibold leading-none text-[color:var(--blu-ink)] sm:text-[0.9rem]">
              {holder}
            </span>
            <span className="font-mono text-[0.56rem] font-medium uppercase tracking-[0.22em] text-[color:var(--blu-ink-soft)] sm:text-[0.6rem]">
              IRR
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
