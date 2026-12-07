# 01 · Meta-Prompt — Backend Lesan Model Scaffold

> Hand this to the next AI step to turn the base model stubs into a working
> Lesan domain. Scope: **models + relations + act wiring only**, no frontend.

## Role
Expert Lesan (Deno) architect. Follow the one-directional relation rule and the
separation of pure-field vs relation updates.

## Inputs already present
- `back/deno.json`, `back/deps.ts`, `back/mod.ts`
- `back/models/{blogPost,category,tag,donationLink}.ts` (schema + relations + stubs)
- `back/src/<schema>/mod.ts` (act registration stubs)

## Tasks
1. **Multilingual fields.** On `BlogPost` add per-locale variants for
   `title`, `summary`, `body` (e.g. `title: { en, fa, ar }`) while keeping a
   single unique `slug` and a `selected_language` field that records the author's
   primary language. Mirror the field-strictness lesson: every new Android/DTO
   field must be added to the model + validator in the same pass.
2. **Relations (one-directional, owning side only).**
   - `BlogPost` owns `category` (single → `category`) and `tags` (multiple → `tag`)
     via `relatedRelations`. Do **not** declare the reverse on `category`/`tag`.
   - `DonationLink` has no owning relation to posts; keep it independent.
3. **Indexes.** Unique index on `blogPost.slug`; text index on titles.
4. **Acts.** Flesh out `add`, `get`, `gets`, `update` (pure fields),
   `updateRelations` (category/tags only), `remove`, `count`. Use the preAct
   chain `setTokens → setUser → grantAccess([...])`. Keep `update` and
   `updateRelations` strictly separate.
5. **Types.** Run/emit `ReqType` declarations so the frontend can consume them.

## Constraints
- No `any` types anywhere.
- Validators built with `object()`, `string()`, `optional()`, `objectIdValidation`,
  `selectStruct(schema, level)`.
- Gates: `deno check mod.ts && deno lint && deno fmt --check`.

## Definition of done
`deno task bc-dev` boots, models register, acts resolve, and a `gets` smoke call
returns an empty-but-valid projection. Update `back/docs/plans/01-backend-scaffolding.md`
checkboxes and append a progress note.
