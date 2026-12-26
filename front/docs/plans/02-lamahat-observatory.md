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
- [x] **App showcase (2026-12-20):** `/support` restructured around the two free apps — Hawraa (حوراء) and Pejvak (پژواک) — with logos, localized descriptions, feature bullets, store buttons (بازار/مایکت as "coming soon", GitHub live) and screenshot slots; informal Persian voice; direct-donation (ZarinPal) panel ready to wire; Persian pinned as the hard default via `localeDetection: false`
- [x] **Hawraa screenshots (2026-12-20):** the three Hawraa slots now show dark-theme captures — home (`hawraa-home.webp`), the reader with the floating recipe picker over a verse (`hawraa-selection.webp`), and the full-screen player (`hawraa-player.webp`) — regenerated via `HomeScreenshotTest` / `ReaderScreenshotTest` / `NowPlayingScreenshotTest` (plus a new dark auto-selection capture and a fix for the `reader-shell-dark.png` filename collision), encoded to 800 px WebP, placed in `public/apps/`, wired in `content/apps.ts`, and `AppShot`'s frame aspect matched to the capture (400/867) so `object-cover` no longer crops the top
- [x] **Support overhaul (2026-12-20):** `/support` rebuilt around a hand-drawn SVG **fanous** (`components/support/HeroLamp.tsx`) inside the hero frame, a redesigned icon family (`components/support/SupportIcons.tsx` — "Lamps of the Observatory") and geometric ornaments (`components/support/Ornament.tsx`: khatam `GeometricBand`, `StarDivider`, `CornerFlourish`); the donate section moved directly under the hero, the transparency section removed, the "why free" copy turned into an editorial timeline with star bullets, and the closing band reworded; `AppCard`/`AppShot` and the `lamp` OrbitGlyph refreshed; new `--lamp-*` tokens + `.fanous-*`/ornament CSS (dark + light, RTL-aware, reduced-motion safe); `support` copy revised in `messages/{fa,en,ar}.json` and `FALLBACK_LINKS` in `src/lib/actions.ts` (fa verbatim, en/ar casual friendly voice)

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
- 2026-12-20 — `/support` copy revision per the author's corrected Persian text: hero title/intro rewritten ("تو این سرا یه چراغ روشن کنیم" + the lifelong-wish paragraph), apps heading/intro updated, the **second app rebranded Pejvak → hearPath** (id `hearpath`, wordmark `hearPath`, logo `public/apps/hearpath.png`; GitHub still `hemedani/pejvak`), Hawraa summary + 4th feature reworded ("همگام با سرور"), and the "why free" section expanded to three paragraphs (`freeBody3` added) with the new quote and donate copy. Fluent EN + AR translations written for every changed string across `messages/{fa,en,ar}.json`. `pnpm typecheck` + `pnpm lint` pass.
- 2026-12-20 — Informal-tone pass on `/support` (per author): Hawraa summary tail rewritten to spoken Persian ("…جدیدی داره که تجربه‌ی جدیدی از قرآن داشته باشید"); softened the agent-authored `donatePrimaryBody`, `donateSoon`, `transparency1Body`, `footnote` in `fa`; replaced the stale `پژواک/Pejvak/بيجفاك` brand mention with **hearPath** in `support.transparency2Body` and `home.supportBody` across fa/en/ar (GitHub repo URLs intentionally left as `/pejvak`). Author's verbatim-provided prose left unchanged. `pnpm typecheck` + `pnpm lint` pass.
- 2026-12-20 — Hawraa summary tail reworded again to the author's final spoken-Persian text (adds "چیدمان صفحه و قاب‌بندی آیات و ترجمه‌ها با اصول طراحی مدرن" + "تجربه‌ی خوب و تازه"); EN/AR rewritten to carry the new meaning. `pnpm typecheck` + `pnpm lint` pass.
- 2026-12-20 — `/support` redesign for the donation hub + app launch. **Default language:** `routing.ts` sets `localeDetection: false` so `/` always serves Persian (the live site was landing on `/en` via `Accept-Language`); kept `defaultLocale: "fa"`. **Content:** added `src/content/apps.ts` (localized `AppEntry` for حوراء + پژواک — tagline, summary, feature bullets, store links, screenshot slots) following the `orbits.ts` `LocalizedText` pattern. **Components:** `components/apps/` — `AppMarks.tsx` (Hawraa Rub-el-Hizb inlined from `ic_launcher_foreground.xml`, `currentColor`), `AppShot.tsx` (phone-frame slot that shows a real `public/apps/*` image when present, labelled placeholder otherwise), `AppCard.tsx` (logo, wordmark, free badge, features, store buttons — بازار/مایکت as `soon` chips, GitHub live). **Page:** rewrote `support/page.tsx` into Hero → Apps → Why free → Donate (direct ZarinPal panel, `coming soon`, + backend `donationLink.gets` cards) → Where support goes; informal first-person Persian voice drawn from the Hawraa onboarding. **Assets:** copied Pejvak `ic_launcher_art.png` → `public/apps/pejvak.png`. **Messages:** replaced the `support` namespace in `fa/en/ar` (37 keys each). `pnpm typecheck` and `pnpm lint` pass (zero `any`). Build not run (per repo rule — awaiting explicit request). Screenshots are placeholder slots; recommended shots to capture are listed in the session report.
- 2026-12-20 — Filled the three Hawraa screenshot slots on `/support` with **dark-theme** captures: home (`hawraa-home.webp`), the reader with the floating recipe chooser over a verse (`hawraa-selection.webp`), and the full-screen player (`hawraa-player.webp`). Regenerated via the Android screenshot suite — added a dark auto-selection capture and renamed the selection shell capture to fix a silent `reader-shell-dark.png` collision — encoded to 800 px WebP in `public/apps/`, and wired `shots[].src`/captions in `content/apps.ts`. `AppShot`'s inner aspect now matches the capture (`400/867`) so `object-cover` no longer crops the top. Pejvak slots remain placeholders. `pnpm typecheck` and `pnpm lint` pass.
- 2026-12-20 — Filled the three **hearPath** (`pejvak` package) screenshot slots with dark-theme captures from the Android app: `hearpath-library.webp` (Library → Folders, 4 imported Persian books), `hearpath-player.webp` (Now Playing mid-session), and `hearpath-discover.webp` (Discover → Browse channel list for Persian). Captured at 1080×2400, cropped to the app viewport above the nav bar, encoded to 800×1734 WebP in `public/apps/`, and wired `shots[].src` in `content/apps.ts` (captions unchanged). 12 demo MP3s generated with ID3 titles/artists and imported through the app's Scan-device flow. Discover → Channels still shows an API error in-app (unresolved; the chosen shots avoid it). `pnpm typecheck` and `pnpm lint` pass; `/support` (fa→/support) and `/en/support` serve all three images.
- 2026-12-20 — `/support` major visual + copy overhaul. **Visuals:** new `components/support/` — `HeroLamp.tsx` (detailed SVG fanous: mihrab arch, khatam spandrels, orbit rings, twinkling stars, chain, glass body with lattice, flickering flame, plinth; `--lamp-*` tokens for dark/light), `SupportIcons.tsx` (redesigned 24×24 stroke-1.5 icon family: lamp, heart-star, khatam star bullet, spark star, check star, card star, bead-tailed long arrow, up-right and down ornaments, store bag, code star, quote mark), `Ornament.tsx` (`GeometricBand` khatam pattern, `StarDivider`, `CornerFlourish`). `globals.css` gains `--lamp-*` tokens, `.fanous-*` rules/keyframes (`flame-flicker`, `glow-breathe`, `star-twinkle`) and ornament helpers (`.ornament-rule*`, `.corner-ornament*`, `.support-arrow`), RTL-aware and disabled under `prefers-reduced-motion`. **Page:** hero with lamp, donate section (`#donate`, ZarinPal panel + backend link cards) moved directly under the hero, apps section, "why free" as an editorial timeline with star bullets + pull-quote card, closing band; transparency section and its message keys removed. **Components:** `AppCard`/`AppShot` restyled (geometric band, logo tile, free badge, star-bulleted features, phone frame with notch + hover lift + featured offset), `OrbitGlyph` `lamp` glyph refreshed to a mini fanous. **Copy:** `support` namespace rewritten in `messages/{fa,en,ar}.json` (31 keys each) — Persian verbatim from the author, English and Arabic in a casual friendly voice; `FALLBACK_LINKS` in `src/lib/actions.ts` updated (fa `lesan-github` → «استار دادن به لسان», sponsors mentions hearPath). `pnpm typecheck`, `pnpm lint`, `pnpm test` (14 files, 56 tests) pass; static Tailwind previews reviewed at 1440px dark/light and 390px RTL. Build not run (per repo rule).
- 2026-12-20 — `/support` declutter + copy update (per author). **Less clutter:** removed the khatam `GeometricBand` border toppers from every frame (donate panel, contribution-link cards, pull-quote card, closing band, `AppCard`), deleted the `GeometricBand` component and the unused `StarBulletIcon`; replaced the giant spinning Shamse `BrandMark` backdrops (hero + closing band) and the khatam spandrel/lattice stars inside `HeroLamp` with a new `StarField` / faint dot-star scatter (`components/support/StarField.tsx`, seeded LCG, accent-coloured halo + core dots, soft twinkle) that echoes the home Glimpse Field; simplified the orbit to a single dashed ring, swapped `StarDivider`'s 8-point star and `CornerFlourish`'s khatam for a small four-point spark, and changed the "why free" timeline bullets to soft glowing dots. **Softer lantern ends:** added a vertical fade `mask` (`fanousFade`) on the arch, chain and lantern so the top (chain tip, arch point, dome) and bottom (base collars, finial, arch feet) ease into the background, plus `.fanous-soft` on the top cap and base groups (lighter brass fill, thinner strokes, dimmer dots). **Copy:** `support.freeBody1–3` replaced with the author's new Persian verbatim (incl. the double space in `رو  از`), EN and AR rewritten in the same casual friendly voice. `pnpm typecheck`, `pnpm lint`, `pnpm test` (14 files / 56 tests) pass; lamp/starfield previewed in dark + light.
- 2026-12-20 — `/support` polish round: `HeroLamp` now carries **three** concentric dashed orbit rings (r = 176 / 148 / 120) that slowly spin in mixed directions and gently flicker via `.fanous-ring-pulse*` (`ring-flicker` keyframes, staggered 5.4s / 6.8s / 8.2s, opacity ~0.18–0.55), and the halo/inner-glow circles no longer inherit the root `stroke` (removed the accidental hard outline around the glow). Reduced-motion turns the pulse off and keeps the rings visible. Copy: fixed `کشته مردن` → `کشته مردم` in `fa.freeBody1`; replaced `freeQuote` with the author's new Persian line (verbatim, trailing zero-width joiners trimmed); reviewed and polished the English and Arabic `freeBody1–3` + `freeQuote` translations for natural, friendly phrasing. `pnpm typecheck`, `pnpm lint`, `pnpm test` (14 files / 56 tests) pass; lamp previewed in dark + light.
- 2026-12-20 — Added a **Ziwound** section (`03 ·`) to `/support`, right after the apps and before "why free" (renumbered to `04 ·`). New `components/projects/` — `ZiwoundCard.tsx` (logo tile with a new `ShieldIcon`, wordmark + live chip, tagline, summary, four feature bullets, rose pill CTA to `https://ziwound.com`, stack line, and a screenshot gallery) and `BrowserShot.tsx` (desktop browser-frame shot with three dots and an LTR address pill, mirroring the `AppShot` halo/hover/caption language). Three clean live captures of ziwound.com were taken with Playwright (cookie banner hidden) — home hero, war-crimes explorer, and the multi-step report form — and encoded to 1440×900 WebP in `public/projects/` (`ziwound-home.webp`, `ziwound-explore.webp`, `ziwound-report.webp`). Copy added to `messages/{fa,en,ar}.json` `support` namespace (16 new keys each: `ziwound*` — Persian in the page's casual voice, English and Arabic in the same friendly register); `ShieldIcon` added to `SupportIcons.tsx`. `pnpm typecheck`, `pnpm lint`, `pnpm test` (14 files / 56 tests) pass; section previewed at 1280px and 390px (RTL) with no overflow.
- 2026-12-21 — Two support-page/chrome fixes. **Responsive app screenshots:** `AppCard` gallery now stacks `grid-cols-1` on mobile and only switches to `grid-cols-3` from `sm:`; `AppShot` drops its 210px cap on mobile (`w-full sm:max-w-[210px]`) and widens the caption measure, so each phone shot fills the card width and stays legible at 320–390px (verified at 320/390/640/768/1280, no overflow). **Clickable brand:** new `components/chrome/BrandLink.tsx` (client) wraps the logo + «لمحات» wordmark in a locale-aware `Link href="/"` for both `Header` and `Footer`; when the visitor is already on the home page it intercepts the click and scrolls smoothly to the top (instant under `prefers-reduced-motion`) instead of being a same-route no-op, and the footer mark now shares the header's hover rotate. `pnpm typecheck`, `pnpm lint`, `pnpm test` (14 files / 56 tests) pass.
- 2026-12-21 — `/support` typography audit + script-aware leading. Root cause of the overlapping dots: headings used Latin display leading (1.05–1.16) which is too tight for Persian/Arabic glyphs that carry dots below the baseline. Added a `.support-page` token block in `globals.css` (`--lead-hero/heading/subhead/quote/note/body`) with tighter Latin values and generous fa/ar values (hero 1.42, headings 1.5, subheads 1.6, quote 1.9, note 1.8, body 2) and switched every heading, intro, card title, quote, footnote and caption in `support/page.tsx`, `AppCard`, `AppShot`, `ZiwoundCard` and `BrowserShot` to them. Added `.chip-label` (uppercase + tracking in Latin; 0.75rem, no tracking/casing in fa/ar) for the donate kicker, coming-soon badge, free chip and live chip — Persian small caps were 9.9–10.5px with letter-spacing that broke cursive joins. Normalised body sizes to a 1rem / 0.95rem / 0.9rem / 0.8rem scale (was 0.98/0.96/0.92/0.78), gave app wordmarks a script-aware font (`font-display` for Latin wordmarks like hearPath, `font-arabic` for Arabic ones) and `leading-[1.15]`, aligned feature icons and timeline bullets to the first line via `calc(var(--lead-body)*0.5em - …)`, and restructured the `AppCard` header so the tagline spans full width on mobile. `pnpm typecheck`, `pnpm lint`, `pnpm test` (14 files / 56 tests) pass; reviewed fa/en/ar at 1440px + 390px, dark and light.
- 2026-12-22 — Added a **BluBank card-to-card panel** on `/support` directly above the ZarinPal gateway panel (while the gateway awaits approval). New `components/support/BankCard.tsx` — a decorative, always-dark bank card (BluBank wordmark, contactless mark, gold chip, grouped card number `6219 8614 9449 0666`, caption + `IRR`, quiet orbit arcs and star beads, hover lift + diagonal sheen, always LTR) — and `components/support/CopyField.tsx` (client) — labelled LTR mono fields for the card number (`6219861494490666`) and Sheba (`IR880560611828007802333001`) with one-click copy, `کپی شد` feedback and an `execCommand` fallback; values wrap only between digit groups. Panel uses turquoise `--orbit`, rose stays on ZarinPal. `SupportIcons.tsx` gains `BankIcon`, `CopyIcon`, `CheckIcon`; `globals.css` gains `--blu-*` tokens and `.bank-card*` rules; `support` namespace grows to **58 keys** per locale (`cardKicker/Title/Body`, `cardNumberLabel`, `cardShebaLabel`, `cardCopy`, `cardCopied`, `cardBank`, `cardCaption`, `cardHint`), `donatePrimaryTitle` retitled to the gateway wording and `donateSoon` now points to card-to-card. `pnpm typecheck`, `pnpm lint`, `pnpm test` (14 files / 56 tests) pass; verified fa/en/ar at 1440px, 390px and 320px, dark and light, clipboard values exact, no overflow.
- 2026-12-22 (follow-up) — BluBank card panel is now **Persian-only** (`showCard = typedLocale === "fa"` in `support/page.tsx`; en/ar keep the ZarinPal panel directly under the heading at `mt-10`, and their `donateSoon` no longer mentions card-to-card). Added the card holder **سید امیر مسعود حسینی**: printed on the card (bottom row beside `IRR`, caption moved up beside the chip, sparkle star nudged clear of the caption) and shown accessibly above the copy fields via a new `UserIcon` + `cardHolderLabel`/`cardHolder` keys (`support` namespace → **60 keys** per locale). New Persian `cardBody` and `cardHint` from the author («…دمتون گرم.»), with matching en/ar translations kept for parity. `pnpm typecheck`, `pnpm lint`, `pnpm test` (14 files / 56 tests) pass; verified fa at 1440/390/320 dark + light, en/ar omit the panel, clipboard values unchanged.
- 2026-12-26 — **Daramet online gateway live on `/support`** (replaces the ZarinPal "coming soon" panel). Daramet's public API is read-only (stats/donates), so direct payment uses its **WebIntent** link (`https://daramet.com/lamahat?webintent&donate=<toman>&message=…`) — the same URL the Daramet panel's own link builder produces. New `src/lib/daramet.ts` (username, `DARAMET_PAGE_URL`, `DARAMET_WEBINTENT_PREFIX`, `darametDonateHref`, preset `[50k, 100k, 200k, 500k]` Toman, `parseDarametStats`, `fetchDarametStats` calling `GET https://daramet.com/api/v2/Total` with `Authorization: DARAMET_API_KEY`, 5-min revalidate, 4s timeout, null fallback) + `getDarametStats` Server Action. New `components/support/DarametPanel.tsx` (rose panel: preset amount tiles as direct WebIntent links, custom-amount form, "what happens next" slip with 3 steps, trust chips, live totals or "be the first" line, link to `daramet.com/lamahat`) and `components/support/DarametCustomAmount.tsx` (client: Persian/Arabic digit normalization, min 10,000 Toman, navigates to the WebIntent URL). BluBank card panel moved below the gateway (still Persian-only); backend `donationLink` rows with provider `daramet` are filtered from the bottom cards to avoid duplication. `support` namespace now **77 keys** per locale (`daramet*` × 22, ZarinPal `donatePrimary*`/`donateSoon` removed); `globals.css` gains `.donate-amount` (RTL-aware sheen) and `.donate-slip`; `DARAMET_API_KEY` documented as a commented placeholder in root `.env.frontend` (real token in ignored `front/.env.local`). `pnpm typecheck`, `pnpm lint`, `pnpm test` (15 files / 63 tests) pass. Build/visual QA not run per repo rule.
- 2026-12-26 (follow-up) — Daramet payment links open in a new tab: preset amount tiles in `DarametPanel.tsx` and the hidden submit anchor in `DarametCustomAmount.tsx` now carry `target="_blank" rel="noopener noreferrer"`, so the external payment flow never navigates away from `/support`. `pnpm typecheck`, `pnpm lint`, `pnpm test` (15 files / 63 tests) pass.
