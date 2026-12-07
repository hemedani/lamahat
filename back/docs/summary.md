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
| `blogPost`    | slug (unique), selected_language, status, title/summary/body (per-locale) | category (single), tags (multiple) |
| `category`    | slug (unique), name/description (per-locale)      | none                     |
| `tag`         | slug (unique), name, color, icon                  | none                     |
| `donationLink`| key (unique), provider, url, amountOptions, title/description/ctaLabel (per-locale), visible, order, active | none |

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
```

## Status

Scaffold. Models register and boot; act bodies are stubs (`{ stub: true }`).
See `docs/plans/01-backend-scaffolding.md`.
