# 01 · Backend Scaffolding Roadmap

Checkable roadmap for the Lamahat Lesan backend. Tick `[ ]` → `[x]` per step.

## Phase A — Bootstrap

- [x] `deno.json` with `bc-dev`, `gen-types`, `check`, `lint`, `fmt`, `test`, `seed`, `start`
- [x] `deps.ts` pinned surface (Lesan, djwt)
- [x] `mod.ts` core app creation + start wiring (boot → setDb → models → ensureIndexes → acts → runServer)
- [x] `utils/` — `context`, `createUpdateAt`, `pagination`, `throwError`, `token`, `setTokens`,
      `setUser`, `grantAccess`, `roles`, `projection`, `slug`, `password`, `ensureIndexes`, `mod`
- [x] `models/mod.ts` barrel + `selectStruct` from `coreApp.schemas`
- [x] Base models: `blogPost`, `category`, `tag`, `donationLink` (+ `user`)
- [x] Unique indexes: `blogPost.slug`, `category.slug`, `tag.slug`, `donationLink.key`, `user.email`
- [x] `selected_language` + localized title/summary/body on `blogPost`
- [x] Multilingual `description` (+ title/ctaLabel) on `donationLink`
- [x] CRUD act stubs incl. `update` vs `updateRelations` split

## Phase B — Domain logic

- [x] Real Lesan model fields & validators (superstruct; `localizedText` sub-object)
- [x] One-directional relations: `blogPost` → `category` (single), `blogPost` → `tags` (multiple),
      with `relatedRelations` reverse `posts` (verified: `category.posts` auto-embeds)
- [x] Unique `slug` index + `selected_language` handling on `blogPost` (slug auto-generated if absent)
- [x] `donationLink` multilingual description fields + `order`/`visible`/`active`
- [x] Acts implemented: `add`, `get`, `gets`, `update`, `updateRelations` (blogPost), `remove`,
      `count` + `blogPost.getBySlug`, `publish`, `unpublish`
- [x] `updateRelations` clears tags on empty array (removeRelation path) and supports
      `removeCategory`
- [x] Slug-conflict handling on `add` (currently relies on the unique index throwing)
- [ ] Text-search `$text` relevance sorting exercised (index present; smoke test pending)

## Phase C — Auth & RBAC

- [x] User model + role enum (`user` | `author` | `admin`) + status
- [x] `setTokens` (JWT HS512 verify) + `setUser` (subject → user row, rejects deleted)
- [x] `grantAccess([{ roles }])` role gate; throws on deny (verified: reader → "You can't do this";
      no token → header error)
- [x] Auth acts: `user.register`, `user.login`, `user.getMe`, `user.createFirstAdmin` (self-closing bootstrap)
- [x] `optionalAuth` for elevated public reads (used by `blogPost.get`/`getBySlug`/`gets`/`count`
      and `donationLink.gets`/`count`)
- [x] Password reset / admin bootstrap act beyond `seed.ts` (`user.setPassword`,
      `user.changePassword`, `user.create`, `user.update`, `user.remove`)

## Phase D — Types & tooling

- [x] `typeGeneration: true` emits `declarations/selectInp.ts` on boot (verified generated)
- [x] `scripts/gen-types.ts` standalone regeneration via `coreApp.generateSchemTypes()`
- [x] `.env.backend` consumed (LESAN_PORT=1410, MONGO_URI/DB_NAME, TOKEN_KEY, FRONTEND_ORIGIN)
- [x] `seed.ts` — idempotent first-admin + sample donation links (`deno task seed`)
- [x] `Dockerfile` (prod, deno:2)
- [x] hurl smoke suite (`http/e2e.hurl`) — `deno task test:http`
- [x] playground collection (`http/e2e.json`) — `deno task test:e2e` (runner in `ignore-scripts/`)
- [ ] Unit tests under `src/**/*_test.ts`

## Verification checklist

- [x] `deno check mod.ts` passes
- [x] `deno lint` clean (125 files, 0 problems)
- [x] `deno fmt --check` clean
- [x] `deno task bc-dev` boots and registers models + acts (verified against throwaway Mongo :27018)
- [x] End-to-end act calls verified over HTTP: register/login, category/tag/post add, gets (draft
      hidden/published shown), publish, getBySlug, update, updateRelations (set + clear), remove,
      count, RBAC denial, one-directional reverse embed, type generation
- [x] `hurl --test http/e2e.hurl` — 19/19 requests pass
- [x] `python3 ignore-scripts/_run_e2e.py --file http/e2e.json` — 17 passed / 3 expected failures / 0 problems

## Progress log

- 2026-12-07 — Backend fully implemented and verified. Models (`user`, `blogPost`, `category`,
  `tag`, `donationLink`) with one-directional relations; auth (`register`/`login`/`getMe`) with
  PBKDF2 + HS512 JWT; `grantAccess` role gate; full CRUD + `updateRelations` + `publish`/`unpublish`
  /`getBySlug` acts (3-file structure); `ensureIndexes` (text + compound); `typeGeneration`
  declarations; idempotent `seed.ts`. Gates green. Boot-tested against a throwaway `mongod` on
  :27018 (db `lamahat_e2e`, server :1411) — all flows exercised via HTTP and passing.
- 2026-12-07 — Added `http/` smoke suites. **Transport finding:** Lesan 0.2.4 accepts ONLY
  `POST /lesan` with a `{service, model, act, details}` body — the `/model/act` path form used by
  older sibling projects returns 501. **hurl finding:** a header must be `token: {{token}}` (no
  surrounding quotes); `token: "{{token}}"` sends literal quote chars and fails JWT verify.
  **Login/register `get`:** computed `{token, user}` responses need `get: optional(object({ token:
  optional(enums([0,1])), user: optional(selectStruct("user",1)) }))`, not a bare `selectStruct`.
  Verified: hurl 19/19 pass; e2e.json 17 pass + 3 expected failures (authz×2, duplicate register),
  0 problems. Remaining: unit tests, slug-conflict UX, `optionalAuth`.
- 2026-12-07 — Made both HTTP suites **self-contained**: added `user.createFirstAdmin` (public,
  refuses once an admin exists) and prepended it to `e2e.hurl` + `e2e.json`, so neither needs
  `deno task seed`. Added a `donationLink.add` step so the donation assertion no longer depends on
  seed data. Verified on fresh unseeded DBs: hurl 20/20 pass; e2e.json 19 pass + 3 expected failures,
  0 problems. Gates green (128 files).
- 2026-12-16 — Landed plan 02 (admin & hero capabilities): per-locale `heroLocales` + public
  `blogPost.getHero` / admin `blogPost.setHero`; `blogPost.gets`/`count` `status:"all"` +
  `heroLocale`; `donationLink.gets`/`count` `all:true` (admin-only); draft confidentiality with
  `optionalAuth` (stale context cleared, malformed token fails); user administration acts
  (`gets`, `count`, `get`, `create`, `update`, `setPassword`, self-service `changePassword`,
  soft-delete `remove`, last-active-admin guard); integrity guards (in-use category/tag,
  duplicate slug/key, required selected-language title/body, race-safe duplicate email).
  **Deviation:** all `count` acts now return a bare number instead of `{ count }`, matching
  `lesanAct<number>`; existing `e2e.hurl` assertion updated (`body == 1`). Docs updated in
  `docs/summary.md` and a deviation note appended to `docs/plans/02-admin-and-hero-capabilities.md`.
  Verified on fresh throwaway DB `lamahat_verify`: `deno check`/`lint`/`fmt:check` clean;
  `http/e2e.hurl` 115/115; `http/e2e.json` 19 passed + 3 expected failures. Declarations regenerated
  by boot (`typeGeneration: true`, not committed). Remaining: unit tests, `$text` relevance test.
