"use client";

import { useEffect, useRef, useState } from "react";
import { BankIcon, CardStarIcon, CheckIcon, CopyIcon } from "@/components/support/SupportIcons";

interface CopyFieldProps {
  label: string;
  /** Raw value written to the clipboard (no spaces). */
  value: string;
  /** Digit groups as displayed, e.g. ["6219", "8614", "9449", "0666"]. */
  groups: readonly string[];
  copyLabel: string;
  copiedLabel: string;
  icon: "card" | "bank";
  emphasis?: "primary" | "secondary";
}

/**
 * A labelled card / Sheba number with a one-click copy button. The value is
 * laid out LTR in mono with tabular figures and wraps only between digit
 * groups, so it stays legible down to 320px; the clipboard always receives the
 * unspaced value. A `textarea` fallback covers non-secure contexts where
 * `navigator.clipboard` is unavailable.
 */
export function CopyField({
  label,
  value,
  groups,
  copyLabel,
  copiedLabel,
  icon,
  emphasis = "secondary",
}: CopyFieldProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    let ok = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      const area = document.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(area);
    }

    if (!ok) return;

    setCopied(true);
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  const Icon = icon === "card" ? CardStarIcon : BankIcon;

  return (
    <div
      data-copied={copied ? "true" : "false"}
      className="group/field relative overflow-hidden rounded-2xl border border-line bg-surface p-4 transition-colors duration-300 hover:border-[color:color-mix(in_srgb,var(--orbit)_40%,var(--line))] data-[copied=true]:border-[color:color-mix(in_srgb,var(--orbit)_55%,var(--line))] sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <span className="inline-flex items-center gap-2.5 text-[0.84rem] font-medium text-muted">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-bg-elevated text-[color:var(--orbit)]">
            <Icon size={14} />
          </span>
          {label}
        </span>

        <button
          type="button"
          onClick={copy}
          aria-label={`${copyLabel} — ${label}`}
          className="inline-flex min-w-[5.6rem] items-center justify-center gap-1.5 rounded-full border border-line-strong bg-bg-elevated px-3.5 py-1.5 text-[0.75rem] font-semibold text-ink-soft transition-all duration-300 hover:border-[color:var(--orbit)] hover:text-[color:var(--orbit)] group-data-[copied=true]/field:border-[color:var(--orbit)] group-data-[copied=true]/field:text-[color:var(--orbit)]"
        >
          {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
          <span aria-live="polite">{copied ? copiedLabel : copyLabel}</span>
        </button>
      </div>

      <p
        dir="ltr"
        className={`mt-3.5 flex flex-wrap items-baseline gap-x-[0.55em] gap-y-1 text-start font-mono tabular-nums text-ink select-all ${
          emphasis === "primary"
            ? "text-[clamp(1.18rem,2.6vw,1.55rem)] font-medium tracking-[0.05em]"
            : "text-[clamp(0.8rem,1.8vw,1.02rem)] font-medium tracking-[0.03em] text-ink-soft"
        }`}
      >
        {groups.map((group, index) => (
          <span key={index} className="whitespace-nowrap">
            {group}
          </span>
        ))}
      </p>
    </div>
  );
}
