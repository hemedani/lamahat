# 01 · Frontend Scaffolding Roadmap

Checkable roadmap for the Lamahat Next.js frontend. Tick `[ ]` → `[x]` per step.

## Phase A — Scaffold (this pass)

- [x] `next.config.ts` with `createNextIntlPlugin` + image remote proxy + Server Actions
- [x] `package.json`, `tsconfig.json` (strict, no `any`), Tailwind + PostCSS configs
- [x] `src/i18n/routing.ts` (en/fa/ar, default `fa`, `dirFor()`)
- [x] `src/i18n/request.ts` (explicit-locale `getRequestConfig`)
- [x] `src/i18n/navigation.ts` (typed `Link`/`redirect`/`usePathname`)
- [x] `src/middleware.ts` (locale negotiation)
- [x] `messages/{en,fa,ar}.json`
- [x] `[locale]/layout.tsx` (`<html lang dir>` + provider + `generateStaticParams`)
- [x] `[locale]/page.tsx` (landing skeleton)
- [x] `[locale]/support/page.tsx` (Philosophy + Contribution Links sections)
- [x] `src/lib/api.ts` (`AppApi` server-only typed channel)
- [x] `src/lib/actions.ts` (`"use server"` action calling AppApi)
- [x] `src/components/ui/icons/` (24×24, stroke 1.5, currentColor)
- [x] `Dockerfile` (standalone)

## Phase B — Real data wiring

- [ ] Replace DTO stubs with generated `ReqType`s from `back/scripts/gen-types.ts`
- [ ] Remove the `getDonationLinks` fallback once the backend returns real links
- [ ] Blog list page (`[locale]/blog/page.tsx`) via Server Action `blogPosts.gets`
- [ ] Post detail page (`[locale]/blog/[slug]/page.tsx`) with localized body render

## Phase C — Design system & polish

- [ ] Estedad font loading (Persian) + Arabic font pairing
- [ ] Radix primitives with explicit `dir`
- [ ] Header / footer / locale switcher (typed navigation)
- [ ] Light/dark theme tokens
- [ ] Metadata + OG per locale, sitemap, robots

## Verification checklist

- [ ] `pnpm typecheck` clean (zero `any`)
- [ ] `pnpm build` succeeds
- [ ] All three locale prefixes render with correct `dir`
