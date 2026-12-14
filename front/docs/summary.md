# Lamahat — Frontend Summary (Next.js App Router)

Lamahat is the multilingual personal journal and open-source support hub for **Seyyed Amir Masoud Hosseini**, creator of Lesan, Hawra, and Pejvak. The frontend uses **Next.js App Router**, React, TypeScript, Tailwind CSS, and `next-intl`; locales are `en`, `fa` (default), and `ar`, with Persian/Arabic rendered RTL.

## Product direction

The home page treats Lamahat as a **living notebook of glimpses** rather than a conventional chronological feed: a thesis-led introduction, an illustrated constellation of the creator's open projects, three evolving themes, and a server-rendered journal preview. The archive remains searchable and filterable, while post pages prioritize quiet, readable long-form content. The direction connects the meaning of *Lamahat* (glimpses/moments) to the project's open-software philosophy.

## Layout

```
front/
├── messages/{en,fa,ar}.json
├── src/
│   ├── middleware.ts                 next-intl locale negotiation
│   ├── i18n/{routing,request,navigation}.ts
│   ├── app/
│   │   ├── globals.css               editorial design tokens, RTL-aware responsive styles
│   │   ├── api/image-proxy/route.ts   safe same-origin proxy for public uploaded covers
│   │   └── [locale]/
│   │       ├── layout.tsx            translated metadata, dir, shared header/footer
│   │       ├── page.tsx              personal-brand / living-notebook landing page
│   │       ├── blog/page.tsx         searchable, topic-filtered post archive
│   │       ├── blog/[slug]/page.tsx  localized long-form article
│   │       └── support/page.tsx      open-source philosophy + contribution links
│   ├── components/
│   │   ├── blog/post-explorer.tsx    client-side search and filters over server data
│   │   ├── site-header.tsx           locale-aware primary navigation
│   │   ├── site-footer.tsx
│   │   └── ui/icons/                 scalable custom SVG icons (24×24, stroke 1.5)
│   └── lib/
│       ├── api.ts                    server-side Lesan transport
│       ├── actions.ts                public reads via Server Actions
│       └── content.ts                locale fallback, date/read-time, safe cover paths
└── docs/
    ├── summary.md
    ├── plans/01-frontend-scaffolding.md
    └── prompts/01-nextjs-app-router-setup.md
```

## Data and rendering rules

- **Server Actions only** for Lesan reads. Client code receives serializable, curated post data and never calls the backend.
- Public requests use Lesan's `POST /lesan` envelope. The frontend falls back to an empty archive if the public API is unavailable; it does not fabricate articles or donation destinations.
- Localized fields prefer the active locale, then fall back to available English, Persian, and Arabic copy.
- Blog cover paths are restricted to `/uploads/...` and served through `/api/image-proxy`; arbitrary remote URLs are not accepted.
- **No `any`.** Generated Lesan declarations are not yet present in the repository, so the current public response parsing remains a small, runtime-checked frontend boundary to be replaced when generated `ReqType`s are available.
- Every page/layout pins its locale explicitly. `fa`/`ar` use RTL document direction and logical CSS properties.

## Scripts

```fish
pnpm dev           # :3000
pnpm build
pnpm typecheck     # tsc --noEmit
pnpm lint
```

## Status

The core personal-brand home, blog archive, localized post detail, shared navigation, and support experience are implemented. Remaining scaffold follow-ups include consuming generated `ReqType`s, self-hosting Persian/Arabic fonts, dark-theme tokens, sitemap generation, and a full production build check. See `docs/plans/01-frontend-scaffolding.md`.
