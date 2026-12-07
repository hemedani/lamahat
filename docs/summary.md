# Lamahat — Root Architecture Summary

**lamahat.ir** is a multilingual personal blog and open-source donation hub for
Seyyed Amir Masoud Hosseini (creator of the Lesan framework, Hawra, and Pejvak).
The platform distributes software for free and hosts a dedicated, multilingual
page on the philosophy of open source with financial contribution links.

## Monorepo layout

```
lamahat/
├── back/               Deno + Lesan backend (MongoDB ODM/ORM)
├── front/              Next.js App Router frontend (next-intl, Tailwind)
├── docs/               Root cross-cutting documentation (this folder)
├── ignore-scripts/     Ad-hoc throwaway scripts (git-ignored, not part of product)
├── docker-compose.yml       Production compose
├── docker-compose.dev.yml   Development compose (hot-reload)
├── .env.backend             Backend env placeholders
└── .env.frontend            Frontend env placeholders
```

## Technology stack

| Layer        | Choice                                                        |
|--------------|---------------------------------------------------------------|
| Backend      | Deno (latest) · Lesan framework (MongoDB-based ODM/ORM) · MongoDB |
| Frontend     | Next.js (latest App Router) · React · TypeScript · Tailwind · `next-intl` |
| Infra        | Docker & Docker Compose (separate dev / prod configs)         |
| Assets       | Custom SVG icons (24×24 viewBox, consistent stroke, optical alignment) |

## Core architectural conventions (derived from Ziwound)

1. **Lesan relations are strictly one-directional** — declared only on the owning
   model via `relatedRelations`; never duplicated on the target model.
2. **Separation of concerns in acts** — pure field updates (`update`) vs relation
   updates (`updateRelations`).
3. **Frontend→backend via Next.js Server Actions only** — never fetch the Lesan
   API from client components; go through the `AppApi` wrapper.
4. **Type safety** — no `any`; rely on auto-generated Lesan `ReqType` declarations.
5. **i18n & RTL/LTR** — `next-intl`, explicit `locale` to `getTranslations()`,
   logical CSS properties (`ps-`/`pe-`/`ms-`/`me-`/`start-`/`end-`), explicit
   `dir` for Radix primitives.
6. **Environment** — separate `.env.backend` / `.env.frontend` at the root.

## Documentation framework

Each of `docs/`, `back/docs/`, `front/docs/` contains:

- `summary.md` — purpose & architecture of that directory.
- `plans/NN-<slug>.md` — roadmap with iterative `[ ]` → `[x]` checklist steps.
- `prompts/NN-<slug>.md` — enhanced meta-prompts for the next implementation step.

Naming convention everywhere: `01-(proper-name).md`.

## Status

Foundational scaffold only. No business logic implemented yet — see
`docs/plans/01-infrastructure-roadmap.md`.
