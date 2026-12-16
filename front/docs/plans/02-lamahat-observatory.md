# 02 · Lamahat Observatory — Creative Personal Blog Roadmap

> **Concept:** *Lamahat (لمحات) means glimpses.* The blog is reimagined as an **Observatory of Glimpses** — a living atlas where essays are stars, disciplines are orbits, and every article carries a constellation sigil generated from its own slug. Persian manuscript warmth meets an observatory instrument: midnight ink, parchment, saffron, turquoise, pomegranate; editorial typography; restrained motion; and a reading experience that feels like navigating a sky rather than scrolling a feed.

**Status: implemented and verified (2026-12-14).** All phases below are complete; the
progress log at the bottom records how each was verified.

## Research basis (2026-12-14)

- **Webflow — 8 web design trends for 2026:** proprietary visual systems over template sameness; art + advanced UI; minimal copy; structured TL;DR overviews; full color systems (not one accent); dynamic text treatments; guided scrolling with wayfinding; the "infinite canvas" (nodes, grids, lines, open space).
- **Digital gardens** (ElasticDog, Maggie Appleton, Mike Caulfield): associative, non-linear knowledge; graph views; backlinks; ideas that evolve. We adapt this into an **Atlas** with constellation links between posts.
- **Owner context:** Lesan (Deno ODM/ORM), Pejvak (offline-first audio), Hawra, ziwound, lesanSatek, nejat-lesan; interests in the Quran, Persian poetry, mathematics & algorithms, programming, and the theoretical philosophy of AI. Default locale `fa`; trilingual `fa` / `en` / `ar`.

## Signature ideas (the non-generic parts)

1. **Glimpse Field (hero):** a custom canvas constellation of drifting points that connect by proximity and lean toward the pointer. Seeded, theme-aware, reduced-motion-safe, paused when off-screen.
2. **Constellation Sigils:** every post's visual identity is a deterministic SVG constellation derived from its slug (same post → same sky, forever). No stock cover images required.
3. **The Atlas (`/blog`):** an interactive node map grouped into six orbits — Philosophy, AI, Mathematics, Programming, Revelation, Poetry. Posts sharing tags are linked by faint "resonance" lines. Hover/focus previews; click opens; search + orbit filters work in all locales and RTL.
4. **Commonplace Deck:** a four-card "commonplace book" on the home page — an ayah, a Persian verse, a proof/equation, a line of code — each with source and a short reflection. Reflects the owner's actual reading life.
5. **Guided reading:** sticky reading rail with section wayfinding, a luminous progress thread, generated table of contents, copy-link action, related glimpses, prev/next navigation, and structured `BlogPosting` JSON-LD.
6. **Night / Manuscript themes:** dark "Observatory" (default) and light "Manuscript" theme, driven entirely by CSS custom properties, persisted in a cookie (`lamahat-theme`) and rendered server-side into `<html data-theme>` so it applies on first paint without any inline script.
7. **Editorial block renderer:** a safe, dependency-free content parser supporting headings, paragraphs, blockquotes, verse blocks, insight callouts, equations, fenced code, lists, and inline emphasis/code/links. No `dangerouslySetInnerHTML`.
8. **Bilingual art direction:** Latin display serif + Persian/Arabic display and text faces loaded through `next/font`, with RTL-first logical layout everywhere.

---

## Phase 0 — Documentation & foundation

- [x] Read root, `back/`, and `front/` `AGENTS.md`
- [x] Research creative blog references (Webflow 2026 trends, digital gardens, editorial/generative patterns)
- [x] Create this plan (`docs/plans/02-lamahat-observatory.md`)
- [x] Create continuation meta-prompt (`docs/prompts/02-lamahat-observatory.md`)
- [x] Update `docs/summary.md` to reflect the implemented architecture
- [x] Tick Phase B/C boxes in `01-frontend-scaffolding.md` that this pass completes

## Phase 1 — Structural repairs (foundation for any model)

- [x] **Next.js 16 file convention:** migrate `src/middleware.ts` → `src/proxy.ts` (deprecated middleware warning)
- [x] **Tailwind CSS 4 setup:** replace Tailwind 3 PostCSS/config assumptions with Tailwind 4 (`@import "tailwindcss"`, `@theme inline`, `@tailwindcss/postcss`); verify build
- [x] **Lesan transport fix in `AppApi`:** POST `/lesan` with `{ service, model, act, details: { set, get } }`; parse `{ success, body }`; send `token` header without `Bearer`; typed errors; never throw raw HTML into UI
- [x] **Backend safety:** `blogPost.getBySlug` must only return `published` posts (no draft leakage)
- [x] **Content domain layer:**
  - [x] `src/types/content.ts` — `LocalizedText`, `Orbit`, `Glimpse`, `GlimpseSource`, `GlimpseTag`, `AtlasGlimpse`, `SupportLink`
  - [x] `src/content/orbits.ts` — five orbit definitions (slug, accent token, glyph, names, descriptions, alias resolution)
  - [x] `src/content/glimpses.ts` — six curated trilingual fallback essays (single source of truth when backend is unavailable/empty)
  - [x] `src/lib/content.ts` — server-only repository: localized resolution with `selected_language` fallback, reading time, backend mapping, adjacent/related posts
  - [x] `src/lib/actions.ts` — server actions: `getPublishedGlimpses`, `getGlimpseBySlug`, `getDonationLinks`, each catching transport errors
  - [x] `src/lib/api.ts` — real Lesan `AppApi` with DTO types (zero `any`)
- [x] **Testability:** pure functions (sigil, atlas layout, markdown blocks, reading time, localized text) isolated for unit tests; Vitest coverage for the pure layer

## Phase 2 — Design system

- [x] Fonts via `next/font`: Estedad (Persian, local variable Farsi-digit WOFF2), Plus Jakarta Sans (Latin display/body), IBM Plex Sans Arabic (Arabic locale/UI), Noto Naskh Arabic (Quranic verses), JetBrains Mono; `--font-script` locale switch wired to Tailwind theme
- [x] Token system in `globals.css`: surfaces, ink, muted, line, saffron/turquoise/rose accents, orbit colors, radii, shadows, motion durations; `[data-theme="light"]` overrides
- [x] Base styles: selection, focus-visible ring, scrollbar, skip-link, reduced-motion fallbacks, balanced headings
- [x] Reusable primitives: `OrbitBadge`, `OrbitGlyph`/`BrandMark` (Shamse rosette, drawn in VectorCraft — `design/brand/`), `Sigil`, `GlimpseCard`, `Reveal` (IntersectionObserver, no-JS visible), `ThemeToggle`, `LocaleSwitcher`
- [x] Extend custom icon set (24×24, stroke 1.5, `currentColor`): `SearchIcon`, `ArrowIcon`, `ArrowUpRightIcon`, `MoonIcon`, `SunIcon`, `MenuIcon`, `CloseIcon`, `CopyIcon`, `CheckIcon`, `SparkIcon`, `ClockIcon`, `GlobeIcon`, `FeatherIcon`
- [x] No hardcoded palette colors in components — CSS variables / semantic classes only

## Phase 3 — Site chrome

- [x] `Header`: glass-on-scroll, brand sigil logomark, nav (Home / Atlas / Support), locale switcher, theme toggle, mobile sheet menu
- [x] `Footer`: colophon, orbit links, GitHub/Lesan links, locale links, "built with Lesan + Next.js" line
- [x] `[locale]/layout.tsx`: fonts, metadata template, theme read from cookie into `<html data-theme>` (no FOUC, no inline script), skip link, header/footer
- [x] `[locale]/not-found.tsx` (root unknown paths fall through to the framework `/_not-found` or the localized one via proxy)
- [x] `sitemap.ts`, `robots.ts`, locale metadata with `alternates`, OG/Twitter tags

## Phase 4 — Home page (Observatory)

- [x] **Hero:** Glimpse Field canvas behind/around an editorial composition; brand wordmark in Arabic/Persian calligraphic display + Latin serif; tagline; two CTAs; stat list; featured glimpse card; orbit rings; scroll cue
- [x] **Current focus strip:** five orbit cards with glyphs, numerals, and short descriptors
- [x] **Latest Glimpses:** asymmetric editorial grid with constellation sigils, index numbers, orbit, title, summary, reading time; featured first post spans larger
- [x] **Atlas preview:** embedded interactive constellation explorer (shared component with `/blog`)
- [x] **Commonplace Deck:** tabbed fragments (Ayah / Verse / Proof / Code) with source and reflection
- [x] **Support teaser:** "Keep the lamp lit" band linking to `/support`
- [x] Motion: staggered reveals, subtle parallax on sigils, hover states; all disabled under `prefers-reduced-motion`

## Phase 5 — Atlas (`/blog`)

- [x] `AtlasExplorer` client component: deterministic orbit clusters, resonance lines, hover/focus preview, click-to-open, keyboard support, search (with Persian/Arabic normalization), orbit filter, RTL-aware
- [x] Mobile layout: map degrades gracefully with selected-panel below and catalogue always accessible
- [x] Editorial list below the map with all posts, readable metadata, empty-search state
- [x] Page metadata + intro copy in three locales
- [x] `?orbit=` deep-link from home orbit cards

## Phase 6 — Reading experience (`/blog/[slug]`)

- [x] `generateStaticParams` for fallback slugs × locales; `generateMetadata` localized; `revalidate` on backend fetch
- [x] Article hero: large sigil, "Glimpse No.", orbit badge, title, summary, date, reading time, original-language note
- [x] `ArticleBody` block renderer + prose styles (drop cap, verse, ayah, callout, equation, code, list, links)
- [x] `ReadingRail` client component: scroll progress thread + active section + copy link
- [x] Related glimpses (shared tags → same orbit), prev/next, back-to-atlas
- [x] JSON-LD `BlogPosting`; not-found handling for unknown slugs
- [x] RTL/LTR correctness for mixed Persian/Arabic/Latin/math content

## Phase 7 — Support page

- [x] Redesign as "Keep the lamp lit": editorial hero, open-source philosophy with pull quote, contribution links from backend with graceful fallback, transparency note
- [x] Preserve required sections: Open Source Philosophy + Contribution Links
- [x] Real data wiring: `donationLink.gets` via fixed `AppApi`; visible/active links render with localized titles

## Phase 8 — Verification & polish

- [x] `pnpm typecheck` clean (zero `any`)
- [x] `pnpm build` passes
- [x] Unit tests pass (`vitest run`) — 4 files, 19 tests
- [x] Boot backend against throwaway Mongo, seed published + draft posts, verify real Server Action data path (`gets`, `getBySlug`, `donationLink.gets`) and draft protection
- [x] Run production server and inspect `/fa`, `/en`, `/ar`, `/blog`, a post page, `/support` in light/dark and RTL/LTR (screenshots)
- [x] Check reduced-motion, keyboard navigation, focus states, contrast, mobile overflow (no horizontal scroll, no console errors)
- [x] Update docs: `front/docs/summary.md`, `front/docs/plans/01-frontend-scaffolding.md`, progress log below
- [x] Append dated note to workspace memory

## Acceptance gates

1. Three locales render with correct `dir`, translated chrome, and localized post content with documented fallback.
2. Home, Atlas, article, and Support pages look intentional at 390px, 1440px (and the responsive classes cover 375/768/1280).
3. Backend communication goes **only** through Server Actions → `AppApi` → `POST /lesan`; no client `fetch` to the backend.
4. No `any`; strict TypeScript; no `dangerouslySetInnerHTML`.
5. Backend unavailable → curated content still renders; backend available with published posts → backend content takes precedence in lists, and curated slugs remain reachable by direct URL as fallback.
6. Draft posts never appear in public lists or by-slug reads (verified against a live backend).
7. Motion respects `prefers-reduced-motion`; theme toggle persists and causes no flash.

## File map (as built)

```
front/src/
├── proxy.ts                          # Next 16 locale negotiation
├── app/
│   ├── globals.css                   # Tailwind 4 + tokens + prose + animations
│   ├── sitemap.ts / robots.ts
│   └── [locale]/
│       ├── layout.tsx                # fonts, theme cookie, chrome
│       ├── page.tsx                  # Observatory home
│       ├── not-found.tsx
│       ├── blog/page.tsx             # Atlas
│       ├── blog/[slug]/page.tsx      # Glimpse reading view
│       └── support/page.tsx
├── app/fonts/                        # Estedad variable WOFF2 (Farsi digits)
├── components/
│   ├── chrome/                       # Header, Footer, ThemeToggle, LocaleSwitcher
│   ├── home/                         # Hero, GlimpseField, ObserverIntro, LatestGlimpses, CommonplaceDeck, SupportBand
│   ├── atlas/                        # AtlasExplorer
│   ├── blog/                         # Sigil, OrbitGlyph, BrandMark, OrbitBadge, GlimpseCard, ArticleBody, ReadingRail
│   └── ui/                           # Reveal, icons
├── content/                          # orbits.ts, glimpses.ts, commonplaces.ts
├── lib/                              # api.ts, actions.ts, content.ts, sigil.ts, markdown.ts, atlas.ts, format.ts, site.ts
│   └── __tests__/                    # markdown, sigil, atlas, content
└── types/content.ts
```

## Progress log

- 2026-12-14 — Plan and meta-prompt created before implementation. Concept selected: **Observatory of Glimpses** (digital-garden atlas + deterministic constellation sigils + editorial reading + dual Night/Manuscript themes). No product code touched yet.
- 2026-12-14 — Foundation complete: Next 16 `proxy.ts`, Tailwind 4, verified Lesan `/lesan` transport, `getBySlug` draft filter in `back/`, typed content repository with trilingual curated fallback, pure parsers/layout modules, and Vitest suite (19 tests).
- 2026-12-14 — Design system, chrome, home, Atlas, article, support, sitemap/robots, favicon, and three-locale messages implemented.
- 2026-12-14 — Verified against a throwaway MongoDB + Lesan backend: seeded published + draft posts and donation links; confirmed published post wins in `/en/blog` and renders localized at `/fa`, `/en`, `/ar`; draft returns 404 and is absent from lists; `/en/support` renders backend donation links. Visual QA at 1440px and 390px in dark, light, and Persian RTL; zero horizontal overflow and zero console errors. Fixed bidi ordering of `#tag` chips in RTL (`dir="ltr"`).
- 2026-12-14 — Added **"The Observer"** intro section after the hero (`ObserverIntro.tsx`, `about` namespace in all three locales). Portrait `khodam.jpg` was cropped and graded with PhotoCraft (via its MCP server) into two theme-matched assets: `khodam-observatory.webp` (dark) and `khodam-manuscript.webp` (warm print for light), swapped by CSS per theme; light theme renders it as a mounted paper print. Verified in en/fa/ar, dark/light, desktop and mobile.
- 2026-12-15 — Typography & identity pass. All Persian text now uses **Estedad** (variable, Farsi digits, local WOFF2); English uses **Plus Jakarta Sans** and Arabic uses **IBM Plex Sans Arabic** to match Estedad's compact low-contrast sans voice; **Noto Naskh Arabic** is reserved for Quranic verse cards. A single `--font-script` locale switch drives body, display and Arabic-script utilities. The Star-of-David-looking symbol was replaced with an original six-fold Iranian-Islamic **Shamse** rosette generated in `design/brand/generate-mark.py`, drawn with VectorCraft (`vectorcraft-cli run --commands design/brand/commands.json`), exported to `public/brand-mark.svg` and `public/favicon.svg`, mirrored as `BrandMark.tsx` (`currentColor`), and reduced to the `shamse` orbit glyph. Verified in fa/en/ar, dark/light, desktop/mobile.
- 2026-12-15 — Theme persistence refactor to remove the React 19 dev error `Encountered a script tag while rendering React component`. The `beforeInteractive` inline bootstrap script is gone; the theme now lives in the `lamahat-theme` cookie (`src/lib/theme.ts`), is read with `cookies()` in `src/app/[locale]/layout.tsx` and rendered straight into `<html data-theme>`, and `ThemeToggle` takes `initialTheme` from `Header` and writes the cookie on toggle. First paint is still flash-free and the persisted theme survives reloads and locale switches. Trade-off: reading the cookie opts the locale routes into dynamic rendering (`ƒ` in the build summary) — acceptable for a backend-driven blog. Verified: typecheck, 19 tests, production build, and a dev-mode headless Chrome run with zero console errors/warnings and no script-tag message.
- 2026-12-16 — Replaced the observer portrait with the new engraved star-chart illustration (`public/gemini-01.jpeg` → `public/observer-portrait.webp`): PhotoCraft graded it to the cream-and-ink palette (levels + warm gradient map) and resized it to 960×960; the `.observer-portrait` frame is now a 1:1 circular plate so the chart's own rings align with the animated orbit rings, reading as a mounted paper print in light theme and an illuminated lens in dark. Single asset, single `<Image>` in `ObserverIntro.tsx`.
- 2026-12-16 — Home hero/observer polish: reworked the hero tagline into an editorial stack (wordmark line-height fixed, quiet lead line + non-italic saffron accent block); removed the portrait caption under the observer image; updated the bio opening and signature role (`برنامه‌نویس`) across all three locales. `pnpm typecheck` and `pnpm lint` pass.
- 2026-12-16 — Hero tagline follow-up: split the lead into `titleLead` + `titleMiddle` lines (`لمحه‌هایی از` / `کوچه‌ی تنگ و ترش`) and left `توسعه متن باز` as the large saffron accent; updated en/ar equivalents.
