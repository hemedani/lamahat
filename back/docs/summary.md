# Lamahat — Backend Summary (Deno + Lesan)

MongoDB-backed API built on the **Lesan** framework (ODM/ORM + act pipeline).
Serves the blog content and donation-link data to the Next.js frontend, which
talks to it **exclusively through Server Actions** (`front/src/lib/api.ts`).

## Layout

```
back/
├── mod.ts                 App bootstrap: new Lesan({…}) → registerModels → registerActs → start
├── deno.json              Tasks: bc-dev (watch), gen-types, check, lint, fmt, test
├── deps.ts                Single pinned dependency surface (Lesan, djwt, bcrypt, std)
├── Dockerfile             Production image
├── models/
│   ├── mod.ts             registerModels() + selectStruct() projection helper
│   ├── blogPost.ts        owns category (single) + tags (multiple) — one-directional
│   ├── category.ts        relation TARGET only (no reverse)
│   ├── tag.ts             relation TARGET only (no reverse)
│   ├── donationLink.ts    standalone, multilingual description fields
│   └── user.ts            auth accounts (PBKDF2 hash + role/status)
├── src/
│   ├── mod.ts             functionsSetup() — registers every domain
│   └── <schema>/          one folder per act: mod.ts + <act>.val.ts + <act>.fn.ts
├── utils/mod.ts           @lib barrel: context, pagination, password, projection, roles,
│                          setTokens, setUser, optionalAuth, grantAccess, userAdmin, filters
└── scripts/gen-types.ts   emit ReqType declarations for the frontend
```

## Models

| Model         | Key pure fields                                   | Relations (owning side)  |
|---------------|---------------------------------------------------|--------------------------|
| `user`        | email (unique sparse), displayName, passwordHash/Salt/Iterations, lastLoginAt, role (user\|author\|admin), status (active\|suspended\|deleted) | none |
| `blogPost`    | slug (unique), selected_language, status (draft\|published), title/summary/body (per-locale), coverImage, publishedAt, heroLocales (`en\|fa\|ar`[]) | category (single), tags (multiple) |
| `category`    | slug (unique), name/description (per-locale)      | none                     |
| `tag`         | slug (unique), name, color, icon                  | none                     |
| `donationLink`| key (unique), provider, url, amountOptions, title/description/ctaLabel (per-locale), visible, order, active | none |

Auth acts: `user.register`, `user.login`, `user.getMe`, and the self-closing `user.createFirstAdmin`
(bootstrap — the HTTP suites call it first, so they are self-contained without `deno task seed`).

Admin user acts (all admin-only unless noted, never return password material):
`user.gets` / `user.count` (search email/displayName, role, status; newest first),
`user.get`, `user.create` (default role `author`), `user.update`, `user.setPassword`,
`user.remove` (soft delete `status: deleted`), and self-service `user.changePassword` (any
authenticated role, verifies current password). The last active admin cannot be demoted,
suspended, removed, or deleted (`cannot demote or remove the last active admin`).

### Hero, list filters, draft security, integrity

- **Per-locale hero**: `blogPost.heroLocales` is a pure field written **only** by admin-only
  `blogPost.setHero({ locale, blogPostId? })` (exclusive per locale; omitting `blogPostId` clears;
  response is the target post or `null`). Public `blogPost.getHero({ locale, fallback? })` returns
  the most recent published post featuring the locale (ties: `_id` desc); `fallback` defaults true
  (most recent published post); `fallback: false` returns `null` when none is featured. `add` /
  `update` never accept `heroLocales`.
- **Admin filters**: `blogPost.gets` / `blogPost.count` accept `status: "all"` and `heroLocale`.
  `donationLink.gets` / `donationLink.count` accept `all: true` (admin only). Omitted/default
  filters preserve public behavior (published posts; visible **and** active links).
- **Draft confidentiality**: `blogPost.get` / `getBySlug` / `gets` / `count` use `optionalAuth`
  (no token = anonymous; malformed/expired token fails `Invalid or expired token`; stale context
  user is cleared). Anonymous and role `user` see only published posts (draft `get` /
  `getBySlug` → `null`; `gets`/`count` force status to `published`, `"all"` treated as
  `published`). Active `author` / `admin` see drafts.
- **`count` shape**: every `count` act returns the **bare number** (e.g. `"body": 3`), not
  `{ count }` — matches the frontend `lesanAct<number>` signature. Recorded as a deviation in
  `docs/plans/02-admin-and-hero-capabilities.md`.
- **Integrity guards**: referenced category/tag delete → `category is in use` / `tag is in use`;
  duplicate post/category/tag `slug` on add **and** update → `slug already exists`; duplicate
  donation-link `key` on add/update → `key already exists`; missing selected-language post
  `title`/`body` on add/update → `selected language title is required` / `selected language body
  is required`. Duplicate user email → `email already exists`.

## Conventions

- **One-directional relations**: declared only on the owner via `relatedRelations`.
  `category`/`tag` never declare a reverse `posts`.
- **Pure vs relation updates split**: `update` touches fields; `updateRelations`
  touches `category`/`tags` only.
- **preAct chain**: `setTokens → setUser → grantAccess([{ roles }])`.
- **No `any`**: strict TS; types come from Lesan + generated `ReqType`.

## Quality gates

```fish
deno task check   # deno check mod.ts
deno task lint
deno task fmt:check
deno task seed    # idempotent first-admin + sample donation links
deno task test:http  # hurl smoke suite (http/e2e.hurl) — self-contained, fresh db
deno task test:e2e   # playground collection (http/e2e.json) via ignore-scripts runner
```

## Status

**Implemented and verified (2026-12-16).** Models register and boot; auth
(`register`/`login`/`getMe`/`createFirstAdmin`), `grantAccess` role gate, full CRUD +
`updateRelations` + `publish`/`unpublish`/`getBySlug`, per-locale hero (`heroLocales`,
`getHero`/`setHero`), admin list filters, draft confidentiality via `optionalAuth`, user
administration, and integrity guards are wired with real ODM calls; `typeGeneration` emits
`declarations/`. Gates green: `deno check mod.ts`, `deno lint`, `deno fmt --check`; hurl
`http/e2e.hurl` 115/115 requests; `http/e2e.json` 19 passed / 3 expected failures / 0 problems
(throwaway DB `lamahat_verify`). Remaining: unit tests under `src/**/*_test.ts`, `$text`
relevance-sort smoke test. See `docs/plans/01-backend-scaffolding.md` and
`docs/plans/02-admin-and-hero-capabilities.md`.

