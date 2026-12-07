# 01 · Meta-Prompt — Lesan Model Setup

> Next AI step for the backend: turn base model stubs into validated, related,
> working Lesan models. Scope: **models + relations + validators + act bodies**.

## Role
Expert Lesan (Deno) domain modeller.

## Rules (non-negotiable)
- **One-directional relations.** Declare a relation ONLY on the owning model with
  `relatedRelations`. Never add a reverse relation on the target.
  → `blogPost` owns `category` (single) and `tags` (multiple).
  → `category` and `tag` keep `*_relations = {}` (target side, no reverse).
- **Pure vs relation separation.** `update` validator accepts pure fields only;
  `updateRelations` accepts `_id` + relation ids (`categoryId`, `tagIds[]`) only.
- **No `any`.** Use Lesan `object/string/optional/array/number/boolean/
  objectIdValidation` and the generated `ReqType` for act bodies.

## Field requirements
1. `blogPost`: `slug` (unique), `selected_language` ∈ {en,fa,ar}, `status`,
   localized `title`/`summary`/`body`, `coverImage`, `publishedAt`.
   Validate that the `selected_language` variant is non-empty.
2. `category` / `tag`: localized `name` (tag also `color`, `icon`), unique `slug`.
3. `donationLink`: unique `key`, `provider`, `url`, `amountOptions[]`,
   localized `title`/**`description`**/`ctaLabel`, `visible`, `order`, `active`.

## Act bodies (replace `noopFn`)
- `add` → `model.insertOne({ doc, relations, projection: get })`
- `get` → `model.findOne({ filters: { _id }, projection: get })`
- `gets` → `model.find({ filters, projection, sort, limit, skip })`
- `update` → `model.updateOne({ filters: { _id }, doc: set, projection: get })` (pure fields)
- `updateRelations` → `model.addRelation/updateRelation` for category/tags, then re-read
- `remove` → `model.deleteOne({ filters: { _id } })`
- `count` → `model.countDocuments({ filters })`

## preAct
Keep `setTokens → setUser → grantAccess([{ roles }])`. Reads use `optionalAuth`
so an operator presenting a token is elevated.

## Gates
`deno task check && deno task lint && deno task fmt:check` must be clean;
`deno task bc-dev` boots; a `gets` smoke call returns a valid empty projection.

## After implementing
Tick `back/docs/plans/01-backend-scaffolding.md` Phase B/C boxes and append a
dated progress note.
