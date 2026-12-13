# 01 · Infrastructure Roadmap

Living roadmap for the Lamahat scaffold → product. Tick `[ ]` → `[x]` as each
minor step lands. Edit in place; supersede decisions by appending dated notes.

## Phase 0 — Repository scaffold (this pass)

- [x] Root monorepo layout (`back/`, `front/`, `docs/`, `ignore-scripts/`)
- [x] `.gitignore` (incl. `ignore-scripts/`, env, build output, mongo-data)
- [x] `.env.backend` / `.env.frontend` placeholder files
- [x] `docker-compose.yml` (prod) + `docker-compose.dev.yml` (hot-reload)
- [x] Root `docs/summary.md`, `back/docs/summary.md`, `front/docs/summary.md`
- [x] Root `docs/prompts/01-backend-model-scaffold.md`
- [x] Root `docs/prompts/01-frontend-i18n-setup.md`
- [x] Backend `deno.json` (tasks incl. `bc-dev`, `gen-types`) + `deps.ts`
- [x] Backend base models: `BlogPost`, `Category`, `Tag`, `DonationLink`
- [x] Backend CRUD act stubs (add/get/gets/update/updateRelations/remove/count)
- [x] Frontend `next.config.ts` (next-intl + image proxy)
- [x] Frontend `src/i18n/` (routing, request, navigation; locales en/fa/ar)
- [x] Frontend App Router skeleton (`[locale]/layout|page`, `support/page`)
- [x] Frontend `src/lib/api.ts` `AppApi` Server-Action wrapper template
- [x] Frontend `src/components/ui/icons/` scalable SVG icon placeholders

## Phase 1 — Backend domain build-out

- [x] Finalise Lesan model fields & validation (multilingual title/summary/body on `BlogPost`)
- [x] Implement one-directional relations: `BlogPost` → `Category` (single), `BlogPost` → `Tag` (multiple)
- [x] Unique `slug` index + `selected_language` handling on `BlogPost`
- [x] `DonationLink` multilingual description fields + ordering/visibility
- [x] Auth: user/role model, JWT session setup, `setTokens`/`setUser`/`grantAccess` preAct chain
- [x] `gen-types` task wiring → emit `ReqType` declarations consumed by the frontend
- [x] Seed script for donation links + first admin (idempotent, `deno task seed`)
- [ ] HTTP smoke suite (`.hurl`) against dev backend

## Phase 2 — Frontend product surfaces

- [ ] `next-intl` messages for `en` / `fa` / `ar` + default `fa`
- [ ] RTL for `fa`/`ar`, LTR for `en`; `dir` propagation to Radix primitives
- [ ] Blog list + post detail pages (locale-scoped, Server Actions only)
- [ ] Support / donation page: "Open Source Philosophy" + "Contribution Links" sections
- [ ] Design system: tokens, typography (Estedad for Persian), icon set
- [ ] Image proxy config for post covers (remote patterns)
- [ ] Metadata / OG per locale, sitemap

## Phase 3 — Integration & deploy

- [ ] Wire `AppApi` to generated `ReqType`s; remove all placeholder stubs
- [ ] Type-check gate: zero `any`, `tsc --noEmit` + `deno check` clean
- [ ] Prod compose build (Dockerfiles for back + front)
- [ ] CI: lint + typecheck + tests
- [ ] Domain `lamahat.ir` TLS + reverse proxy

## Decision log

- 2026-12-07 — Scaffold created. Backend port chosen `1410` (distinct from
  Hawra `1407`, lesanSatek `1370`) to avoid local collisions. Default locale
  set to `fa` (Persian-first audience).
