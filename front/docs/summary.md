# Lamahat — Frontend Summary (Next.js App Router)

Multilingual blog + donation-hub UI built with **Next.js (App Router)**, React,
TypeScript, Tailwind CSS, and `next-intl`. Locales: `en`, `fa` (default), `ar`.
`fa`/`ar` render RTL; `en` renders LTR.

## Layout

```
front/
├── next.config.ts         createNextIntlPlugin + image remote proxying + Server Actions
├── package.json / tsconfig.json / tailwind.config.ts / postcss.config.mjs
├── Dockerfile             Standalone production build
├── messages/{en,fa,ar}.json
├── src/
│   ├── middleware.ts      next-intl locale negotiation
│   ├── i18n/
│   │   ├── routing.ts     locales, defaultLocale, dirFor()
│   │   ├── request.ts     getRequestConfig (explicit locale)
│   │   └── navigation.ts  typed Link / redirect / usePathname
│   ├── app/
│   │   ├── globals.css
│   │   └── [locale]/
│   │       ├── layout.tsx  <html lang dir> + NextIntlClientProvider
│   │       ├── page.tsx    landing skeleton
│   │       └── support/page.tsx  Philosophy + Contribution Links
│   ├── lib/
│   │   ├── api.ts          AppApi — server-only typed backend channel
│   │   └── actions.ts      "use server" actions calling AppApi
│   └── components/ui/icons/  scalable SVG icon set (24×24, stroke 1.5)
```

## Rules

- **Server Actions only.** Backend calls live in `src/lib/actions.ts` (`"use server"`)
  and go through `AppApi` (`src/lib/api.ts`). No `fetch` from client components.
- **No `any`.** Strict TS; DTOs mirror generated `ReqType`s.
- **Explicit locale** passed to `getTranslations({ locale, namespace })`.
- **RTL/LTR** via logical CSS properties (`ps-`/`pe-`/`ms-`/`me-`/`start-`/`end-`)
  and explicit `dir` on Radix primitives.
- **Icons**: 24×24 viewBox, single stroke-width constant, `currentColor`, optical
  alignment, optimised paths.

## Scripts

```fish
pnpm dev           # :3000
pnpm build
pnpm typecheck     # tsc --noEmit
pnpm lint
```

## Status

Scaffold. Home + support render with placeholder content; donation links fall back
until the backend domain (Phase B/2) is live. See `docs/plans/01-frontend-scaffolding.md`.
