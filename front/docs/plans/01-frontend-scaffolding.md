# 01 · Frontend Scaffolding Roadmap

Checkable roadmap for the Lamahat Next.js frontend. Tick `[ ]` → `[x]` per step.

> Phase B/C work was completed as part of the **Observatory of Glimpses** pass —
> see `docs/plans/02-lamahat-observatory.md` for the full record.

## Phase A — Scaffold (this pass)

- [x] `next.config.ts` with `createNextIntlPlugin` + image remote proxy + Server Actions
- [x] `package.json`, `tsconfig.json` (strict, no `any`), Tailwind + PostCSS configs
- [x] `src/i18n/routing.ts` (en/fa/ar, default `fa`, `dirFor()`)
- [x] `src/i18n/request.ts` (explicit-locale `getRequestConfig`)
- [x] `src/i18n/navigation.ts` (typed `Link`/`redirect`/`usePathname`)
- [x] `src/proxy.ts` (locale negotiation; was `src/middleware.ts` before the Next 16 migration)
- [x] `messages/{en,fa,ar}.json`
- [x] `[locale]/layout.tsx` (`<html lang dir>` + provider + `generateStaticParams`)
- [x] `[locale]/page.tsx` (landing skeleton → now the Observatory home)
- [x] `[locale]/support/page.tsx` (Philosophy + Contribution Links sections)
- [x] `src/lib/api.ts` (`AppApi` server-only typed channel)
- [x] `src/lib/actions.ts` (`"use server"` actions calling AppApi)
- [x] `src/components/ui/icons/` (24×24, stroke 1.5, currentColor)
- [x] `Dockerfile` (standalone)

## Phase B — Real data wiring

- [ ] Replace DTO stubs with generated `ReqType`s from `back/scripts/gen-types.ts` — deferred:
  `src/types/declarations/` is not present in the repo, so `src/lib/api.ts` carries hand-written
  DTOs that were validated against a live Lesan backend. Swap them in when declarations are generated.
- [x] Real donation links wired via `donationLink.gets`; fallback links retained for backend outages
- [x] Blog list page (`[locale]/blog/page.tsx`) via Server Action `blogPost.gets` — the Atlas
- [x] Post detail page (`[locale]/blog/[slug]/page.tsx`) with localized body render
- [x] `blogPost.getBySlug` restricted to published posts (draft protection, backend + action)

## Phase C — Design system & polish

- [x] Font loading: Estedad (all Persian text, local variable Farsi-digit WOFF2), Plus Jakarta Sans
  (English display/body), IBM Plex Sans Arabic (Arabic locale + Arabic-script UI), Noto Naskh Arabic
  (Quranic verses only), JetBrains Mono — via `next/font` CSS variables
- [x] Brand identity: original six-fold Iranian-Islamic Shamse rosette drawn with VectorCraft
  (`design/brand/` → `public/brand-mark.svg`, `public/favicon.svg`, `BrandMark`, `shamse` glyph)
- [x] No Radix dependency; custom accessible primitives with explicit RTL handling
- [x] Header / footer / locale switcher (typed navigation) + mobile sheet + theme toggle
- [x] Night (Observatory) / light (Manuscript) theme tokens, persisted before paint
- [x] Metadata + OG per locale, `sitemap.ts`, `robots.ts`, `favicon.svg`, JSON-LD

## Verification checklist

- [x] `pnpm typecheck` clean (zero `any`)
- [x] `pnpm build` succeeds
- [x] `pnpm test` passes (Vitest: markdown, sigil, atlas, content)
- [x] All three locale prefixes render with correct `dir`
- [x] Live backend verification: published post wins, draft hidden (list + by-slug 404), donation links render
- [x] Visual QA: dark/light, RTL/LTR, 1440px desktop and 390px mobile
