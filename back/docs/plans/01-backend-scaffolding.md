# 01 · Backend Scaffolding Roadmap

Checkable roadmap for the Lamahat Lesan backend. Tick `[ ]` → `[x]` per step.

## Phase A — Bootstrap (this pass)

- [x] `deno.json` with `bc-dev`, `gen-types`, `check`, `lint`, `fmt`, `test`
- [x] `deps.ts` pinned surface (Lesan, djwt, bcrypt, std fs)
- [x] `mod.ts` core app creation + start wiring
- [x] `utils/mod.ts` — `createUpdateAt`, `activeRoleMixin`, `MyContext`, preAct stubs
- [x] `models/mod.ts` — `registerModels()` + `selectStruct()`
- [x] Base models: `blogPost`, `category`, `tag`, `donationLink`
- [x] Unique indexes: `blogPost.slug`, `category.slug`, `tag.slug`, `donationLink.key`
- [x] `selected_language` + multilingual title/summary/body on `blogPost`
- [x] Multilingual `description` (+ title/ctaLabel) on `donationLink`
- [x] CRUD act stubs incl. `update` vs `updateRelations` split
- [x] `Dockerfile` (prod)

## Phase B — Domain logic

- [ ] Replace `noopFn` stubs with real ODM calls (`insertOne`, `findOne`, `find`, `updateOne`, `deleteOne`, `countDocuments`)
- [ ] Implement `updateRelations` for `blogPost` (category single + tags multiple) via `addRelation`/`updateRelation`
- [ ] Localized text validation: require the `selected_language` variant to be present
- [ ] Slug generation + uniqueness conflict handling on `add`
- [ ] Soft draft/publish transition on `blogPost` (`status` + `publishedAt`)

## Phase C — Auth & RBAC

- [ ] User model + role model (Author / Admin)
- [ ] Implement `setTokens` (JWT verify) and `setUser` (subject → user doc)
- [ ] Implement `grantAccess` role comparison; return 501 on deny
- [ ] Public read path via `optionalAuth` for elevated operator reads

## Phase D — Types & tooling

- [ ] `scripts/gen-types.ts` emits `ReqType` declarations consumed by frontend
- [ ] `.env.backend` consumed (LESAN_PORT=1410, MONGO_URI, JWT_SECRET)
- [ ] HTTP smoke suite (`http/*.hurl`) against dev backend
- [ ] Seed script in `ignore-scripts/` (categories, tags, donation links)

## Verification checklist

- [ ] `deno task check` passes
- [ ] `deno task lint` clean
- [ ] `deno task fmt:check` clean
- [ ] `deno task bc-dev` boots and registers models + acts without error
