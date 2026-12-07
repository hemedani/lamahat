# 01 · Meta-Prompt — Frontend next-intl Setup

> Hand this to the next AI step to configure i18n + RTL/LTR on the Next.js
> frontend scaffold. Scope: **frontend routing, locale plumbing, layout shell**.

## Role
Expert Next.js (App Router) + `next-intl` architect.

## Inputs already present
- `front/next.config.ts` (with `createNextIntlPlugin`)
- `front/src/i18n/{routing,request,navigation}.ts`
- `front/src/app/[locale]/{layout,page}.tsx`, `front/src/app/[locale]/support/page.tsx`
- `front/messages/{en,fa,ar}.json`
- `front/src/lib/api.ts` (`AppApi` Server-Action wrapper)

## Tasks
1. **Routing config.** Locales `['en','fa','ar']`, default `fa`. Locale prefix
   strategy: `as-needed` (or explicit per product decision). Export typed
   navigation (`Link`, `redirect`, `usePathname`) from `src/i18n/navigation.ts`.
2. **Request config.** `getRequestConfig` that always resolves messages for the
   incoming `locale` — never rely on an implicit locale.
3. **Layout.** `generateStaticParams` for all locales. Compute `dir` from locale
   (`fa`/`ar` → `rtl`, `en` → `ltr`) and set `<html lang dir>`. Pass explicit
   `locale` to `getTranslations({ locale, namespace })` in server components.
4. **RTL/LTR correctness.** Use logical CSS properties only (`ps-`,`pe-`,`ms-`,`me-`,
   `start-`,`end-`). For any Radix primitive, pass `dir` explicitly.
5. **Support page.** Wire the two sections — "Open Source Philosophy" and
   "Contribution Links" — to translated strings; contribution links come from the
   backend via a Server Action through `AppApi` (no client fetch).
6. **Icons.** Keep `src/components/ui/icons/` as typed React components sharing a
   `24×24` viewBox, `stroke-width="1.5"`, `currentColor`, optical alignment.

## Constraints
- No `any`. Server Actions only for backend calls.
- Type-check gate: `tsc --noEmit` clean; `next build` passes.

## Definition of done
`/`, `/support`, and all three locale prefixes render with correct direction and
translated chrome. Update `front/docs/plans/01-frontend-scaffolding.md` and append
a progress note.
