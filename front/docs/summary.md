# Lamahat — Frontend Summary (Next.js App Router)

Multilingual blog + donation-hub UI built with **Next.js 16 (App Router)**, React 19,
TypeScript, Tailwind CSS 4, and `next-intl`. Locales: `en`, `fa` (default), `ar`.
`fa`/`ar` render RTL; `en` renders LTR.

The product is designed as an **Observatory of Glimpses** — see
`docs/plans/02-lamahat-observatory.md` for the concept, and
`docs/prompts/02-lamahat-observatory.md` for a continuation brief.

An authenticated **admin panel** (`/[locale]/admin`) is implemented — see
`docs/plans/03-admin-panel.md`. It consumes backend plan 02 capabilities: per-locale hero,
all-status lists, draft confidentiality with staff preview, user administration, and integrity
guards. `ADMIN_HERO` / `ADMIN_USERS` default on and can be disabled with `=false`.

## Routes

| Route | Purpose |
|---|---|
| `/[locale]` | Observatory home: hero + Glimpse Field, six orbits, latest glimpses, Atlas preview, Commonplace Deck, support band |
| `/[locale]/blog` | The Atlas: interactive constellation map, search + orbit filters, selected-glimpse panel, full catalogue (`?orbit=` deep-link supported) |
| `/[locale]/blog/[slug]` | Reading view: sigil hero, parsed article body, reading rail (TOC + progress + copy link), related posts, prev/next, JSON-LD |
| `/[locale]/support` | "Keep the lamp lit": hero with SVG fanous, donate panel (Daramet online gateway with preset WebIntent amounts + custom amount + live totals, Persian-only BluBank card-to-card panel with card holder + copyable card/Sheba, backend contribution links with fallback), free-app showcase (Hawraa, hearPath), Ziwound project showcase (browser shots of ziwound.com), editorial "why free" timeline, closing band |
| `/[locale]/admin` | Staff dashboard: counts, hero state, quick actions |
| `/[locale]/admin/{posts,categories,tags}` | Post/taxonomy CRUD; draft preview at `/admin/posts/[id]/preview` |
| `/[locale]/admin/donations` | Admin-only donation-link CRUD |
| `/[locale]/admin/hero`, `/admin/users` | Admin-only per-locale hero picker and user administration |
| `/sitemap.xml`, `/robots.txt` | SEO routes |

`/fa` is the default locale and is served without a prefix (`localePrefix: "as-needed"`).

## Layout

```
front/
├── next.config.ts         createNextIntlPlugin + image remote proxying + Server Actions
├── package.json / tsconfig.json / postcss.config.mjs / vitest.config.mts
├── Dockerfile             Standalone production build
├── messages/{en,fa,ar}.json
├── public/                brand-mark.svg, favicon.svg, observer-portrait.webp, apps/ (phone shots), projects/ (ziwound-*.webp)
├── design/brand/          generate-mark.py, commands.json (VectorCraft batch), shamse.svg/png
├── docs/                  plans, prompts, this summary
└── src/
    ├── proxy.ts           next-intl locale negotiation (Next 16 proxy convention)
    ├── i18n/
    │   ├── routing.ts     locales, defaultLocale, dirFor()
    │   ├── request.ts     getRequestConfig (explicit locale)
    │   └── navigation.ts  typed Link / redirect / usePathname / useRouter
    ├── app/
    │   ├── globals.css    Tailwind 4 tokens, locale script stack, prose, atlas, reading rail, animations
    │   ├── fonts/         Estedad variable WOFF2 (Farsi digits) + OFL note
    │   ├── sitemap.ts / robots.ts
    │   └── [locale]/
    │       ├── layout.tsx          fonts, theme cookie, header/footer, metadata
    │       ├── page.tsx            Observatory home
    │       ├── not-found.tsx       branded 404
    │       ├── blog/page.tsx       Atlas
    │       ├── blog/[slug]/page.tsx reading view
    │       └── support/page.tsx    Hero (fanous) · Donate · Apps · Why free · Closing
    ├── components/
    │   ├── chrome/        Header, Footer, BrandLink, ThemeToggle, LocaleSwitcher
    │   ├── home/          Hero, GlimpseField, ObserverIntro, LatestGlimpses, CommonplaceDeck, SupportBand
    │   ├── atlas/         AtlasExplorer
    │   ├── blog/          Sigil, OrbitGlyph/BrandMark, OrbitBadge, GlimpseCard, ArticleBody, ReadingRail
    │   ├── apps/          AppCard, AppShot, AppMarks (Hawraa, hearPath)
    │   ├── projects/      ZiwoundCard, BrowserShot (desktop browser-framed screenshots)
    │   ├── support/       HeroLamp, StarField (faint stars), SupportIcons ("Lamps of the Observatory"), Ornament (StarDivider, CornerFlourish), DarametPanel + DarametCustomAmount (online gateway), BankCard + CopyField (BluBank transfer panel)
    │   └── ui/            Reveal, icons (24×24, stroke 1.5, currentColor)
    ├── content/
    │   ├── orbits.ts      five canonical orbits + localization helpers
    │   ├── glimpses.ts    six curated trilingual fallback essays
    │   └── commonplaces.ts Ayah / Verse / Proof / Code fragments
    ├── lib/
    │   ├── api.ts         AppApi — server-only Lesan channel (POST /lesan)
    │   ├── daramet.ts     Daramet WebIntent URLs + read-only stats API (DARAMET_API_KEY)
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

## Typography & identity

| Script | Family | Where | Notes |
|---|---|---|---|
| Persian | **Estedad** (`next/font/local`, variable 100–900, Farsi-digit build) | every Persian glyph on `fa` pages — body, display, eyebrows, UI, wordmark | `src/app/fonts/Estedad-FD-Variable.woff2`, OFL |
| Latin | **Plus Jakarta Sans** (`next/font/google`, variable 200–800) | `en` display + body, numerals, Latin inside any locale | compact, low-contrast geometric sans chosen to share Estedad's screen-first voice |
| Arabic | **IBM Plex Sans Arabic** (`next/font/google`, 300–700) | `ar` locale body + display, Arabic-script UI/wordmark on `en` | same calm low-contrast sans voice as Estedad |
| Quran | **Noto Naskh Arabic** (`next/font/google`) | Quranic verse cards only (`.article-verse-*`, Commonplace ayah) | deliberately kept in the traditional Naskh voice |
| Mono | **JetBrains Mono** (`next/font/google`) | code, equations, numerals/labels | |

- Tailwind tokens (`@theme inline` in `globals.css`): `--font-sans`, `--font-display` (Plus Jakarta Sans),
  `--font-arabic` (IBM Plex Sans Arabic), `--font-persian` (Estedad), `--font-quran` (Noto Naskh Arabic),
  `--font-mono` (JetBrains Mono) → utilities `font-display`, `font-arabic`, `font-persian`, `font-quran`, `font-mono`.
- `--font-script` is the single locale switch: `html[lang="fa"]` → Estedad, `html[lang="ar"]` →
  IBM Plex Sans Arabic, `html[lang="en"]` → Plus Jakarta Sans. `body`, `.font-display`, `.font-arabic`
  and every script-aware prose rule read it, so Persian/Arabic headings never fall back to a Latin face.
- **Brand mark — the Shamse (شمشه):** an original six-fold Iranian-Islamic rosette (interwoven kite
  petals, tapered hooks kissing the neighbouring inner edge, five-dot rays, central six-point star).
  Geometry is generated by `design/brand/generate-mark.py`, drawn headlessly in **VectorCraft**
  (`vectorcraft-cli run --commands design/brand/commands.json`) and exported to
  `public/brand-mark.svg`; `public/favicon.svg` is the same mark on a rounded midnight tile.
  `BrandMark.tsx` mirrors the shapes as compact `currentColor` paths (inherits theme ink);
  the `shamse` orbit glyph is a 24×24 six-petal reduction for 13–20 px badges.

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
  persisted in a cookie (`lamahat-theme`, contract in `src/lib/theme.ts`), read server-side in
  `src/app/[locale]/layout.tsx` and rendered into `<html data-theme>` so it applies on first paint
  with no inline bootstrap script. `ThemeToggle` writes the cookie and updates the DOM immediately.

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

Implemented and verified (2026-12-15): typecheck clean, build passes, 19 unit tests pass,
live-backend verification (published/draft/donation links) passes, visual QA in dark/light and
RTL/LTR at desktop and mobile widths. Typography migrated to Estedad (Persian) + Plus Jakarta Sans
(English) + IBM Plex Sans Arabic (Arabic), with Noto Naskh Arabic kept for Quranic verses, and the
brand symbol replaced by the original VectorCraft-drawn Shamse rosette. See
`docs/plans/02-lamahat-observatory.md`.

Admin panel and public per-locale hero wiring landed 2026-12-16 (typecheck, lint, 54 unit tests
clean; build not re-run in that pass). Remaining polish is tracked in `docs/plans/03-admin-panel.md`
(optional RHF/Zod layer and live RTL/device QA).

`/support` overhaul landed 2026-12-20: custom SVG fanous hero lamp with a faint `StarField` backdrop
(replacing khatam border bands and Shamse backdrops), redesigned icon family in `components/support/`,
donate section moved directly under the hero, transparency section removed, `AppCard`/`AppShot`
restyled, and revised `support` copy across fa/en/ar (Persian verbatim, English/Arabic casual).
A **Ziwound** project section (`components/projects/`, `public/projects/ziwound-*.webp`) was added
after the apps. A **BluBank card-to-card panel** (`components/support/BankCard.tsx` + `CopyField.tsx`,
`--blu-*` tokens and `.bank-card*` CSS) sits above the ZarinPal gateway panel while the gateway awaits
approval — Persian locale only — showing the card holder name and one-click copy for the card / Sheba
numbers. `pnpm typecheck`, `pnpm lint` and `pnpm test`
(56 tests) pass.

Daramet donation gateway landed 2026-12-26: `/support` now leads with a Daramet online-gateway panel
(`DarametPanel` + `DarametCustomAmount`, `src/lib/daramet.ts`). Preset amounts (50k / 100k / 200k / 500k
Toman) are plain WebIntent links (`https://daramet.com/lamahat?webintent&donate=<toman>`) that open
Daramet's payment flow with the amount pre-filled; a custom-amount form does the same client-side.
Live totals come from the read-only Daramet API (`GET /api/v2/Total`, `Authorization: DARAMET_API_KEY`,
5-minute revalidate, hidden when the key is missing/unreachable). The BluBank card panel sits below it
and the ZarinPal "coming soon" panel was removed. `pnpm typecheck`, `pnpm lint`, `pnpm test` (15 files,
63 tests) pass.
