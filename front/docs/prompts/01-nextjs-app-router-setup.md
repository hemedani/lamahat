# 01 · Meta-Prompt — Next.js App Router Setup

> Next AI step for the frontend: build out the App Router product surfaces on top
> of the i18n scaffold. Scope: **pages, Server-Action data flow, components**.

## Role
Expert Next.js App Router + `next-intl` + React Server Components engineer.

## Rules (non-negotiable)
- **Server Actions only** for backend calls. Add a `"use server"` function in
  `src/lib/actions.ts` that uses `AppApi` (`src/lib/api.ts`). Client components
  never `fetch` the backend.
- **No `any`.** Import DTOs / generated `ReqType`s; strict TS.
- **Explicit locale** to `getTranslations({ locale, namespace })`; call
  `setRequestLocale(locale)` in every page/layout for static rendering.
- **RTL/LTR**: logical CSS properties only; pass `dir` to Radix primitives;
  `<html lang dir>` from `dirFor(locale)`.

## Tasks
1. **Blog list** `src/app/[locale]/blog/page.tsx` — call a new
   `getBlogPosts(locale)` action (AppApi `blogPosts.gets`), render cards.
2. **Post detail** `src/app/[locale]/blog/[slug]/page.tsx` — resolve the localized
   body for the active locale (fallback to `selected_language`), render MDX-safe
   blocks, show category + tags (one-directional: read from the post doc only).
3. **Support page** — replace `getDonationLinks` fallback with real links; sort by
   `order`, respect `visible`/`active`.
4. **Layout chrome** — header with typed `Link` nav + locale switcher; footer.
5. **Icons** — extend `src/components/ui/icons/` following the 24×24 / stroke-1.5 /
   currentColor contract; do not hardcode colors.

## Gates
`pnpm typecheck` clean, `pnpm build` passes, three locales render correctly.

## After implementing
Tick `front/docs/plans/01-frontend-scaffolding.md` Phase B/C boxes and append a
dated progress note.
