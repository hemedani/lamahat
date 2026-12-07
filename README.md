# Lamahat · lamahat.ir

Multilingual personal blog and open-source donation hub for **Seyyed Amir Masoud
Hosseini** (creator of the [Lesan](https://lesan.dev) framework, Hawra, and
Pejvak). Software is distributed for free; a dedicated multilingual `/support`
page explains the open-source philosophy and lists contribution links.

## Stack

- **Backend** — Deno + Lesan (MongoDB ODM/ORM) + MongoDB → `back/`
- **Frontend** — Next.js (App Router) + React + TypeScript + Tailwind + `next-intl` → `front/`
- **Infra** — Docker & Docker Compose (dev + prod)

## Quick start (dev)

```fish
# Full stack via compose
docker compose -f docker-compose.dev.yml up

# Or run separately
cd back;  deno task bc-dev          # :1410  (needs Mongo)
cd front; pnpm install; pnpm dev   # :3000
```

Env placeholders live at `.env.backend` and `.env.frontend` (copy real values
into your secret store; never commit them).

## Documentation

Each of `docs/`, `back/docs/`, `front/docs/` follows the same framework:

- `summary.md` — directory purpose & architecture
- `plans/NN-<slug>.md` — iterative `[ ]` → `[x]` roadmap
- `prompts/NN-<slug>.md` — enhanced meta-prompts for the next AI step

Start with `docs/summary.md` and `docs/plans/01-infrastructure-roadmap.md`.

## Status

**Foundational scaffold only.** Directory structure, config, base Lesan models,
routing skeletons, and the documentation framework are in place. No business
logic implemented yet.
