# AGENTS.md — Lamahat

Agent rules and conventions for the **Lamahat** project (`lamahat.ir`). Read this before writing any
code. Lamahat is a **multilingual personal blog and open-source donation hub** for Seyyed Amir Masoud
Hosseini (creator of the Lesan framework, Hawra, and Pejvak). Software is distributed for free; a
dedicated multilingual `/support` page discusses the philosophy of open source and lists contribution
links.

This is the **root** agent file and is authoritative for product invariants and cross-cutting rules.
`back/` and `front/` each have their own `AGENTS.md` with sector-specific rules — **always read the
nearest one before editing files in that directory.**

---

## Architecture

```
lamahat/
├── AGENTS.md                 # this file — product rules (authoritative)
├── docs/                     # root cross-cutting docs (summary / plans / prompts)
├── back/                     # Deno + Lesan + MongoDB backend — see back/AGENTS.md
│   └── AGENTS.md
├── front/                    # Next.js App Router frontend — see front/AGENTS.md
│   └── AGENTS.md
├── ignore-scripts/           # ad-hoc throwaway scripts (gitignored, never part of the product)
├── docker-compose.yml        # production compose
├── docker-compose.dev.yml    # development compose (hot-reload)
├── .env.backend              # backend env placeholders
└── .env.frontend             # frontend env placeholders
```

- **Backend before frontend** for any feature: models → validators → acts → generated types → client
  consumption.
- The backend folder is **`back/`** (not `backend/`); the web client is **`front/`** (not `web/`).
- **Precedence:** nearest `AGENTS.md` → root `AGENTS.md` → `docs/`. Where a plan document and the code
  disagree, **the code wins** — then fix the plan. Full order: **code > plan > AGENTS.md > docs.**

---

## Tech stack (do not swap without a strong, stated reason)

| Layer     | Choice                                                                 |
|-----------|------------------------------------------------------------------------|
| Backend   | Deno (latest) + **Lesan** (`jsr:@hemedani/lesan`) + MongoDB 7+          |
| Auth      | JWT (HS512, `djwt`), token in the `token` request header (no `Bearer`)  |
| Frontend  | Next.js (latest, App Router) + React + TypeScript + Tailwind + `next-intl` |
| i18n      | `next-intl` — locales `en`, `fa` (default), `ar`                        |
| Infra     | Docker & Docker Compose (separate dev / prod configs)                   |
| Assets    | Custom SVG icons (24×24 viewBox, stroke-width 1.5, `currentColor`)      |

Conventions are inherited from the owner's **Lesan / ziwound / lesanSatek / Pejvak / Hawraa** projects.
When in doubt about framework mechanics, match those repos — not generic Deno or generic React habits.

---

## Ports & environment (this machine)

- Backend default port: **1410** (distinct from the owner's other projects: lesanSatek 1370, Hawraa
  1407, Pejvak 1405, nejayat/lesan 1404, ziwound 1405/1406 — avoid local collisions).
- Frontend default port: **3000**. MongoDB: **27017**.
- Env lives in **`.env.backend`** and **`.env.frontend`** at the repo root (placeholders committed;
  real secrets injected via compose and never committed).

---

## Lesan conventions (summary — full detail in `back/AGENTS.md`)

1. **One-directional relations.** Declare a relation only on the owning model (the one holding the
   foreign key) with `relatedRelations`; Lesan auto-creates the reverse on the target. **Never define
   the same relation on both models.**
2. **Single relations are embedded** in the parent document — filter on `relation._id`, never
   denormalise a parallel `relationId` pure field.
3. **Separate pure-field updates from relation updates**: `update` (fields) vs `updateRelations`
   (relations).
4. **Every act** is three files (`mod.ts` / `<act>.val.ts` / `<act>.fn.ts`); the validator is written
   **before** the implementation. `schema ≠ folder` — acts register under the real model.
5. **`typeGeneration: true`** regenerates `back/declarations/` on server start; the frontend consumes
   only those generated types. Never edit or commit `declarations/`.
6. **Strict TypeScript, no `any`** — end to end, relying on the generated `ReqType`.

---

## Frontend conventions (summary — full detail in `front/AGENTS.md`)

1. **Server Actions only** for backend communication. Client components never `fetch` the Lesan API —
   go through Server Actions backed by the `AppApi` wrapper (`front/src/lib/api.ts`).
2. **`next-intl`** with explicit `locale` passed to `getTranslations({ locale, namespace })`.
3. **RTL/LTR**: `fa`/`ar` render RTL, `en` renders LTR. Use **logical CSS properties only**
   (`ps-`/`pe-`/`ms-`/`me-`/`start-`/`end-`). Pass `dir` explicitly to Radix primitives.
4. **No `any`** — types come from the generated Lesan `ReqType` declarations.

---

## Documentation & plan discipline

Each of `docs/`, `back/docs/`, `front/docs/` keeps the same framework:

- `summary.md` — orientation and ground truth for that directory. Read it first when picking up work.
- `plans/NN-<slug>.md` — the roadmap **and** the progress record. Every legacy/minor step is a
  checkbox `[ ]` you flip to `[x]` as it lands.
- `prompts/NN-<slug>.md` — the original brief / enhanced meta-prompts for the next step.

Naming convention everywhere: **`01-(proper-name).md`**.

> ⚠️ **Update the plan file after EVERY small task** — tick the box and append a dated progress-log
> entry. Not at the end of a phase or session; after each small task. When a contract changes in one
> sector, sync ALL related docs across sectors in the same pass.

---

## Scripting conventions

- Any ad-hoc script (data entry, migration, seeding, automation) goes in **`ignore-scripts/`** at the
  project root. The folder is gitignored so scripts are never committed. Run from the root, e.g.
  `python3 ignore-scripts/_seed.py`.

---

## Commands

```fish
# Full stack (dev)
docker compose -f docker-compose.dev.yml up

# Backend (Deno) — from back/
deno task bc-dev          # watch mode, playground at http://localhost:1410/playground
deno check mod.ts         # typecheck
deno lint ; deno fmt      # lint / format

# Frontend (Next.js) — from front/
pnpm install
pnpm dev                  # http://localhost:3000
pnpm build
pnpm typecheck            # tsc --noEmit
```

Do **not** automatically run dev servers or build commands — provide them and wait for an explicit
request.

---

## Git commit

When I say `git commit`: act as an expert Git commit assistant. Review the recent changes
(`git diff` / staged files) and generate **Conventional Commits with Gitmoji prefixes** (e.g.
`:sparkles: feat(blog): add post slug index`, `:bug: fix(api): guard empty projection in gets`).

- **Conventional structure**: Gitmoji + type (`feat`/`fix`/`refactor`/`docs`/`test`/`chore`) +
  optional `(scope)` + `:` + concise imperative description (≤50 chars subject). Body if needed.
- **Grouping**: break changes into logical, atomic commits (one per concern), not one lump.
- **Execution**: output and run the `git add <files>` + `git commit -m "…"` commands directly; do not
  ask for confirmation; do not rebase/squash/amend. Only new commits on the current branch.
- Breaking change → `!` after type. Reference issue numbers when relevant.
- Never commit secrets, `.env`, or generated `back/declarations/`.

⚠️ **WARNING**: Under no circumstances use `git reset` — it can permanently erase days of work and has
caused data loss before. Avoid it entirely.
