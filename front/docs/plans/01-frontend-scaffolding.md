# 01 · Frontend Scaffolding Roadmap

Living roadmap for the Lamahat Next.js frontend. Tick `[ ]` → `[x]` as each minor step lands.

## Phase A — Scaffold

- [x] `next.config.ts` with `createNextIntlPlugin` + image remote proxy + Server Actions
- [x] `package.json`, `tsconfig.json` (strict, no `any`), Tailwind + PostCSS configs
- [x] `src/i18n/routing.ts` (en/fa/ar, default `fa`, `dirFor()`)
- [x] `src/i18n/request.ts` (explicit-locale `getRequestConfig`)
- [x] `src/i18n/navigation.ts` (typed `Link`/`redirect`/`usePathname`)
- [x] `src/middleware.ts` (next-intl locale negotiation)
- [x] `messages/{en,fa,ar}.json`
- [x] `[locale]/layout.tsx` (`<html lang dir>` + provider + `generateStaticParams`)
- [x] `[locale]/page.tsx` (personal-brand landing page)
- [x] `[locale]/support/page.tsx` (philosophy + contribution channels)
- [x] `src/lib/api.ts` (server-side Lesan transport)
- [x] `src/lib/actions.ts` (`"use server"` public reads)
- [x] `src/components/ui/icons/` (24×24, stroke 1.5, `currentColor`)
- [x] `Dockerfile` (standalone)

## Phase B — Real data wiring

- [ ] Replace runtime-checked response boundary with generated `ReqType`s from `back/scripts/gen-types.ts` when declarations are available
- [x] Remove the hardcoded `getDonationLinks` placeholder; unavailable support data now renders a truthful empty state
- [x] Blog list page (`[locale]/blog/page.tsx`) via Server Action `blogPost.gets`
- [x] Post detail page (`[locale]/blog/[slug]/page.tsx`) with localized content, category, tags, and safe block rendering
- [x] Support page reads visible/active contribution links through a Server Action

## Phase C — Design system & polish

- [ ] Self-host Estedad (Persian) + a considered Arabic font pairing
- [ ] Add Radix primitives only where needed; pass `dir` explicitly
- [x] Header / footer / locale switcher with typed next-intl navigation
- [ ] Dark-theme tokens and user-controlled theme switch
- [x] Localized metadata and Open Graph fields per locale
- [ ] Sitemap generation
- [x] Same-origin `/api/image-proxy` for safe public upload covers
- [x] Responsive editorial design tokens, custom SVG brand marks, and reduced-motion handling

## Phase D — The living notebook brand experience

- [x] Shape the homepage around Lamahat as a garden of glimpses: thesis-led hero, project constellation, evolving themes, and recent writing
- [x] Add a searchable, topic-filtered archive with no-JavaScript server-rendered article content
- [x] Give the support page a distinct open-source manifesto and contribution surface
- [x] Complete English, Persian, and Arabic interface copy with RTL-aware layouts

### Design direction and research

The chosen direction is a **digital garden / open notebook**, not a conventional portfolio grid: ideas and themes lead, dates remain useful metadata, and subtle interaction rewards exploration without making reading harder. It fits the Lamahat name and the multilingual, open-source work described in the project spec.

- [IndieWeb: Digital gardens](https://indieweb.org/digital_garden) — topic topography, ongoing growth, and playful public learning.
- [Maggie Appleton: digital-gardeners](https://github.com/MaggieAppleton/digital-gardeners) — practical patterns and resources for connected notes.
- [AIDesigner: Personal Blog template](https://www.aidesigner.ai/templates/websites/blogs/personal-blog-1) — thesis-first introduction, focus areas, editorial index, and an authored footer.

## Verification checklist

- [x] `pnpm typecheck` clean (zero `any` in the frontend changes)
- [x] `pnpm lint` clean with the Next.js 16 ESLint CLI config
- [x] `pnpm exec next typegen` succeeds
- [ ] `pnpm build` succeeds (not run in this pass, per repository instruction not to start automatic builds)
- [ ] Exercise all three locales against a running frontend/backend and verify direction + live content

## Progress log

- 2026-12-13 — Replaced the landing skeleton with the living-notebook personal brand experience; added translated global chrome, archive and article routes, server-side Lesan reads, a restricted cover-image proxy, and the open-source support presentation. Typecheck, ESLint, route type generation, locale-key parity, and lockfile checks pass. Production build and live backend validation remain outstanding.
