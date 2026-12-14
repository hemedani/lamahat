# Lamahat — Frontend Summary (Next.js App Router)

Multilingual blog + donation-hub UI built with **Next.js 16 (App Router)**, React 19,
TypeScript, Tailwind CSS 4, and `next-intl`. Locales: `en`, `fa` (default), `ar`.
`fa`/`ar` render RTL; `en` renders LTR.

The product is designed as an **Observatory of Glimpses** — see
`docs/plans/02-lamahat-observatory.md` for the concept, and
`docs/prompts/02-lamahat-observatory.md` for a continuation brief.

## Routes

| Route | Purpose |
|---|---|
| `/[locale]` | Observatory home: hero + Glimpse Field, five orbits, latest glimpses, Atlas preview, Commonplace Deck, support band |
| `/[locale]/blog` | The Atlas: interactive constellation map, search + orbit filters, selected-glimpse panel, full catalogue (`?orbit=` deep-link supported) |
| `/[locale]/blog/[slug]` | Reading view: sigil hero, parsed article body, reading rail (TOC + progress + copy link), related posts, prev/next, JSON-LD |
| `/[locale]/support` | "Keep the lamp lit": philosophy, contribution links (backend with fallback), transparency pillars |
| `/sitemap.xml`, `/robots.txt` | SEO routes |

`/fa` is the default locale and is served without a prefix (`localePrefix: "as-needed"`).

## Layout

```
front/
├── next.config.ts         createNextIntlPlugin + image remote proxying + Server Actions
├── package.json / tsconfig.json / postcss.config.mjs / vitest.config.mts
├── Dockerfile             Standalone production build
├── messages/{en,fa,ar}.json
├── public/favicon.svg
├── docs/                  plans, prompts, this summary
└── src/
    ├── proxy.ts           next-intl locale negotiation (Next 16 proxy convention)
    ├── i18n/
    │   ├── routing.ts     locales, defaultLocale, dirFor()
    │   ├── request.ts     getRequestConfig (explicit locale)
    │   └── navigation.ts  typed Link / redirect / usePathname / useRouter
    ├── app/
    │   ├── globals.css    Tailwind 4 tokens, prose, atlas, reading rail, animations
    │   ├── sitemap.ts / robots.ts
    │   └── [locale]/
    │       ├── layout.tsx          fonts, theme bootstrap, header/footer, metadata
    │       ├── page.tsx            Observatory home
    │       ├── not-found.tsx       branded 404
    │       ├── blog/page.tsx       Atlas
    │       ├── blog/[slug]/page.tsx reading view
    │       └── support/page.tsx    Philosophy + Contribution Links
    ├── components/
    │   ├── chrome/        Header, Footer, ThemeToggle, LocaleSwitcher
    │   ├── home/          Hero, GlimpseField, LatestGlimpses, CommonplaceDeck, SupportBand
    │   ├── atlas/         AtlasExplorer
    │   ├── blog/          Sigil, OrbitGlyph/BrandMark, OrbitBadge, GlimpseCard, ArticleBody, ReadingRail
    │   └── ui/            Reveal, icons (24×24, stroke 1.5, currentColor)
    ├── content/
    │   ├── orbits.ts      five canonical orbits + localization helpers
    │   ├── glimpses.ts    six curated trilingual fallback essays
    │   └── commonplaces.ts Ayah / Verse / Proof / Code fragments
    ├── lib/
    │   ├── api.ts         AppApi — server-only Lesan channel (POST /lesan)
    │   ├── actions.ts     "use server" actions with graceful fallbacks
    │   ├── content.ts     server-side repository (backend-first, curated fallback)
    │   ├── markdown.ts    dependency-free article AST parser
    │   ├── sigil.ts       deterministic slug → constellation
    │   ├── atlas.ts       deterministic atlas layout + tag resonance edges
    │   ├── format.ts      locale-aware date/number formatting
    │   ├── site.ts        site URL/name/author helpers
    │   └── __tests__/     Vitest unit tests
    └── types/content.ts   shared domain types
```

## Data flow

1. Page (Server Component) calls `src/lib/actions.ts` (`"use server"`).
2. The action calls `AppApi` (`src/lib/api.ts`), which POSTs to `${LESAN_API_INTERNAL_URL}/lesan`
   with `{ service: "main", model, act, details: { set, get } }`.
3. Responses use the Lesan envelope `{ success, body }`; the token travels in the `token`
   header with no `Bearer` prefix. Backend env vars: `LESAN_API_INTERNAL_URL` or `LESAN_API_URL`
   (default `http://127.0.0.1:1410`).
4. `src/lib/content.ts` resolves locale-specific text (current locale → `selected_language` →
   fallback order). Published backend posts win; when the backend is unreachable or empty, the
   curated glimpses render instead. Curated slugs stay reachable by direct URL as a fallback.
5. Draft posts are filtered by the backend `getBySlug` act and re-checked in the action.

## Rules

- **Server Actions only.** Backend calls live in `src/lib/actions.ts` and go through `AppApi`.
  No `fetch` from client components.
- **No `any`.** Strict TS. DTOs in `src/lib/api.ts` mirror the live Lesan models; if
  `back/scripts/gen-types.ts` declarations are generated into `src/types/declarations/`, they can
  replace the hand-written DTOs.
- **Explicit locale** passed to `getTranslations({ locale, namespace })`; every new message key
  must be added to all three `messages/*.json`.
- **RTL/LTR** via logical CSS properties (`ps-`/`pe-`/`ms-`/`me-`/`start-`/`end-`). Neutral-symbol
  prefixes such as `#tag` carry `dir="ltr"` so they read correctly in RTL.
- **Article content** is parsed into an AST (`src/lib/markdown.ts`) and rendered as React
  elements — no `dangerouslySetInnerHTML`.
- **Icons**: 24×24 viewBox, stroke 1.5, `currentColor`, optically centred.
- **Themes**: `data-theme="light"` on `<html>` switches to the Manuscript palette; preference is
  persisted in `localStorage` (`lamahat-theme`) and applied before paint.

## Scripts

```fish
pnpm dev           # :3000 (backend: cd ../back && deno task bc-dev)
pnpm build
pnpm start
pnpm typecheck     # tsc --noEmit
pnpm lint
pnpm test          # vitest run
```

## Status

Implemented and verified (2026-12-14): typecheck clean, build passes, 19 unit tests pass,
live-backend verification (published/draft/donation links) passes, visual QA in dark/light and
RTL/LTR at desktop and mobile widths. See `docs/plans/02-lamahat-observatory.md`.
