# 02 · Meta-Prompt — Lamahat Observatory (Creative Personal Blog)

> Hand this prompt to any capable coding model continuing the work. It is self-contained: read the plan
> `front/docs/plans/02-lamahat-observatory.md`, then this file, then the three `AGENTS.md` files
> (root, `back/`, `front/`). Where code and docs disagree, **code wins**; update docs to match.

## Role

You are a senior creative frontend engineer + editorial designer + Next.js App Router specialist.
You care about structural correctness first (types, data flow, routing, RTL, build gates) and craft
second (typography, motion, composition, micro-interaction). You do not produce generic "AI blog"
layouts, gradient-purple SaaS cards, or stock-photo heroes.

## The product

**Lamahat (لمحات)** is Seyyed Amir Masoud Hosseini's multilingual personal blog and open-source
donation hub (`lamahat.ir`). Locales: `fa` (default), `en`, `ar`; `fa`/`ar` are RTL. The owner's
worlds: **the Quran, Persian poetry, mathematics & algorithms, programming, and the theoretical
philosophy of AI**. He created **Lesan** (Deno ODM/ORM), Pejvak, Hawra, ziwound, lesanSatek, and
nejat-lesan.

## Creative direction — "Observatory of Glimpses"

`Lamahat` means *glimpses*. The blog is an observatory: essays are stars, disciplines are orbits,
and every article has a **constellation sigil** deterministically generated from its slug.

- **Palette:** midnight ink surfaces, parchment ink, saffron gold, Persian-tile turquoise,
  pomegranate rose, muted mist. Full color system, not one accent. Light theme = "Manuscript"
  (warm paper, dark ink); dark theme = "Observatory" (default).
- **Type:** Estedad for every Persian glyph; Plus Jakarta Sans for English; IBM Plex Sans Arabic for
  Arabic; Noto Naskh Arabic kept for Quranic verses; JetBrains Mono for code/math. Loaded via
  `next/font`, mapped to CSS variables (`--font-script` switches per locale), used through Tailwind
  theme tokens.
- **Mark:** the Shamse — an original six-fold Iranian-Islamic rosette drawn with VectorCraft
  (`design/brand/`), used as `BrandMark`, favicon and the `shamse` orbit glyph.
- **Signature moments:** Glimpse Field canvas hero; deterministic constellation sigils; interactive
  Atlas node map with resonance lines and orbit filters; Commonplace Deck (Ayah / Verse / Proof /
  Code); guided reading rail with luminous progress thread; dual theme with no flash.
- **Tone of copy:** brief, precise, quietly poetic. No marketing fluff, no emoji.

## Non-negotiable engineering rules

1. **Next.js 16 App Router.** `params` is a Promise (`await params`). Middleware is **`src/proxy.ts`**
   (not `middleware.ts`). Read `node_modules/next/dist/docs/` before using a framework API you are
   unsure about. Do not use removed/renamed APIs.
2. **Tailwind CSS 4** (installed). Use `@import "tailwindcss";` and `@theme inline` tokens in
   `globals.css`. Remove Tailwind 3 assumptions (`@tailwind base`, `tailwind.config.ts` content
   scanning is optional/not needed). If the build complains about the PostCSS plugin, install/use
   `@tailwindcss/postcss` or the Turbopack loader per bundled docs.
3. **Server Actions only for backend calls.** Client components never `fetch` the Lesan backend.
   Server Components call server actions (`src/lib/actions.ts`, `"use server"`) which call `AppApi`
   (`src/lib/api.ts`, server-only). Never import `api.ts` from a client component.
4. **Lesan transport (verified, 0.2.4):** `POST ${BASE}/lesan` with JSON body
   `{ service: "main", model, act, details: { set, get } }`. Response is `{ success, body }`; errors
   are HTTP 501 with `{ success: false, body: { message } }`. Auth header is `token: <jwt>` with
   **no `Bearer`**. `gets`/`get` return arrays in `body`; `getBySlug` returns one object in `body`.
5. **No `any`.** Strict TypeScript. Use generated `ReqType` when declarations exist; otherwise
   hand-written DTO interfaces that mirror them. Validate/normalize unknown JSON defensively.
6. **i18n:** `next-intl` with explicit `locale` in `getTranslations({ locale, namespace })`; call
   `setRequestLocale(locale)` in every page/layout. Add every new key to all three
   `messages/{en,fa,ar}.json` in the same pass. Use typed `Link`/`redirect` from
   `src/i18n/navigation.ts`.
7. **RTL/LTR:** `<html lang dir>` from `dirFor(locale)`. Logical CSS properties only
   (`ps-`/`pe-`/`ms-`/`me-`/`start-`/`end-`, `text-start`/`text-end`). Test both directions.
8. **Icons:** custom `src/components/ui/icons/` — `viewBox="0 0 24 24"`, stroke width `1.5`,
   `currentColor`, `fill="none"`, round caps/joins, props extend `SVGProps` + optional `size`.
9. **Safety:** no `dangerouslySetInnerHTML` for article content. Parse the body into React elements.
   JSON-LD may be serialized safely (escape `<`).
10. **No hardcoded palette colors in components** — use CSS variables / semantic classes so both
    themes work.
11. **Content fallback:** `src/content/glimpses.ts` is a curated trilingual fallback so the site is
    rich when the backend is down or empty. If the backend returns published posts, backend content
    wins. Localized field resolution: `field[locale] ?? field[selected_language] ?? field.en ?? field.fa`.
12. **Performance/accessibility:** canvas and observers clean up on unmount; pause off-screen/hidden;
    `prefers-reduced-motion` disables non-essential motion; focus-visible rings; skip link; real
    buttons/links for interaction; `aria` labels localized.
13. **Documentation discipline:** after each meaningful task, tick the relevant boxes in
    `front/docs/plans/02-lamahat-observatory.md` and append a dated progress-log line. Update
    `front/docs/summary.md` when the architecture changes.

## Data contracts (target)

```ts
type Locale = "en" | "fa" | "ar";

interface LocalizedText { en?: string; fa?: string; ar?: string }

type OrbitSlug = "quran" | "poetry" | "mathematics" | "ai-philosophy" | "programming";

interface Glimpse {
  slug: string;
  selectedLanguage: Locale;
  title: string;          // resolved for active locale
  summary: string;        // resolved
  body: string;           // resolved markdown-like source
  publishedAt: string;    // ISO
  readingMinutes: number;
  orbit: Orbit;
  tags: Array<{ slug: string; name: string; color?: string }>;
  accent?: string;
  coverImage?: string;
}
```

Backend `blogPost` fields: `slug`, `selected_language`, `status`, `title{fa,en,ar}`,
`summary?{fa,en,ar}`, `body{fa,en,ar}`, `coverImage?`, `publishedAt?`, `category?{slug,name,description}`,
`tags?[{slug,name,color}]`, `createdAt`, `updatedAt`.

- `blogPost.gets`: `set` supports `page`, `limit`, `skip`, `search`, `status`, `categoryId`, `tagIds`,
  `selected_language`, `sortBy` (`createdAt|updatedAt|publishedAt|relevance`), `sortOrder`.
  Public default = `published`, sorted by `publishedAt` desc. **Send `set` with at least `{}`.**
- `blogPost.getBySlug`: `set: { slug }` → single object in `body`.
- `donationLink.gets`: `set: { page, limit }` → array in `body`, visible+active, sorted by `order`.
- `get` projections: explicit nested objects for relations, e.g.
  `{ slug: 1, title: 1, summary: 1, body: 1, selected_language: 1, publishedAt: 1, createdAt: 1, category: { slug: 1, name: 1 }, tags: { slug: 1, name: 1, color: 1 } }`.

## Content format (lightweight, dependency-free)

`body` is a line-oriented markdown-like string parsed into React elements:

- `## Heading` (h2), `### Heading` (h3)
- blank-line-separated paragraphs
- `> quote` blockquotes (last `> — Source` line treated as citation)
- `:::verse Title — Poet` … `:::` (poetry/scripture, centered/RTL-aware)
- `:::insight` … `:::` (illuminated callout)
- `:::equation` … `:::` (monospace/serif formula block, LTR isolated)
- fenced code blocks ```` ```lang ````
- `- ` unordered lists, `1. ` ordered lists
- inline `**bold**`, `*italic*`, `` `code` ``, `[label](https://…)` (safe http/https only)
- `---` divider

## Required routes

| Route | Purpose |
|---|---|
| `/[locale]` | Observatory home: hero + field, focus orbits, latest glimpses, atlas preview, commonplace deck, support band |
| `/[locale]/blog` | The Atlas: interactive constellation explorer + filters/search + editorial list |
| `/[locale]/blog/[slug]` | Reading view: sigil hero, body, reading rail, related, prev/next |
| `/[locale]/support` | "Keep the lamp lit": philosophy + contribution links (real backend + fallback) |
| `not-found` | On-brand lost-star page |

## Execution order (structural first)

1. Fix foundation: proxy migration, Tailwind 4, `AppApi` transport, `getBySlug` draft filter.
2. Build types, content fallback, pure libs (sigil, markdown parser, atlas layout, content repo).
3. Add unit tests for pure libs; run them.
4. Design tokens, fonts, layout chrome, icons.
5. Build pages/components in order: home → atlas → article → support → not-found → sitemap/robots.
6. Translate all chrome keys in `en`/`fa`/`ar`.
7. Run `pnpm typecheck`, unit tests, `pnpm build`.
8. Boot backend + seed data on a throwaway DB and verify the real Server Action path.
9. Visual QA with screenshots at mobile/desktop, RTL/LTR, light/dark; fix defects.
10. Update docs and progress log.

## Definition of done

- `pnpm typecheck` clean (zero `any`), `pnpm build` passes, pure-lib tests pass.
- All three locales render with correct direction and translated chrome; no missing-key fallbacks.
- Home, Atlas, article, support pages are visually distinctive, responsive, accessible, and
  reduced-motion-safe.
- Backend path verified against a running Lesan instance; fallback path verified with backend down.
- Plan checkboxes and progress log updated; `front/docs/summary.md` reflects reality.
