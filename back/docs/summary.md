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
│   └── donationLink.ts    standalone, multilingual description fields
├── src/
│   ├── mod.ts             registerActs() aggregator
│   ├── _crudStub.ts       shared CRUD act stub factory (update vs updateRelations split)
│   └── <schema>/mod.ts    per-schema act setup
├── utils/mod.ts           createUpdateAt, activeRoleMixin, MyContext, preAct chain
└── scripts/gen-types.ts   emit ReqType declarations for the frontend
```

## Models

| Model         | Key pure fields                                   | Relations (owning side)  |
|---------------|---------------------------------------------------|--------------------------|
| `user`        | email (unique sparse), displayName, passwordHash/Salt/Iterations, role (user\|author\|admin), status | none |
| `blogPost`    | slug (unique), selected_language, status, title/summary/body (per-locale) | category (single), tags (multiple) |
| `category`    | slug (unique), name/description (per-locale)      | none                     |
| `tag`         | slug (unique), name, color, icon                  | none                     |
| `donationLink`| key (unique), provider, url, amountOptions, title/description/ctaLabel (per-locale), visible, order, active | none |

Auth acts: `user.register`, `user.login`, `user.getMe`, and the self-closing `user.createFirstAdmin`
(bootstrap — the HTTP suites call it first, so they are self-contained without `deno task seed`).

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

**Implemented and verified.** Models register and boot; auth (`register`/`login`/`getMe`),
`grantAccess` role gate, full CRUD + `updateRelations` + `publish`/`unpublish`/`getBySlug` acts are
wired with real ODM calls; `typeGeneration` emits `declarations/`. Boot-tested against a throwaway
Mongo (all flows green). Remaining: hurl suite + unit tests, slug-conflict UX. See
`docs/plans/01-backend-scaffolding.md`.

