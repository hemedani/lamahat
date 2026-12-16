# 02 · Handoff Brief — Build the Backend Contract the Admin Frontend Needs

You are the backend implementer. Build against the requirements in
`back/docs/plans/02-admin-and-hero-capabilities.md`. That file is the **contract**; this brief is how
to work.

## Read first

1. Root `AGENTS.md`, then `back/AGENTS.md` (authoritative for acts, validators, relations, RBAC,
   type generation).
2. The requirements document above.
3. The frontend consumer: `front/docs/plans/03-admin-panel.md` and `front/src/lib/api.ts`.

Do **not** change the frontend. If a contract must differ, record the deviation in the requirements
document and tell the frontend owner before landing it.

## Scope

Deliver in this order:

1. **Draft confidentiality + optional auth** (`get`, `getBySlug`, `gets`, `count`).
2. **Admin filters** — `post.status: "all"`, `donationLink.all`, and `heroLocale`.
3. **Per-locale hero** — `heroLocales` field + `getHero` (public) + `setHero` (admin-only).
4. **User administration** — `gets`, `count`, `get`, `create`, `update`, `setPassword`,
   `changePassword`, `remove`, with the last-active-admin guard.
5. **Integrity guards** — referenced category/tag deletion, duplicate slug/key/email, required
   selected-language title/body.
6. **Media upload** — explicitly **out of scope** for this pass.

## Hard constraints

- Preserve public defaults when new filters are omitted. Omitting `status` still means `published`;
  omitting `all` still means visible **and** active donation links.
- `heroLocales` is admin-writable **only** through `setHero`; `add`/`update` must not accept it.
- Never return password hashes, salts, or iterations.
- Optional auth: no token → anonymous; invalid/expired token → error, not a silent downgrade.
- Error strings listed in the requirements are UI contracts. Keep them exact.
- No `any`. Validate every new `set` field. One-directional relations. Pure vs relations updates stay
  separate.
- Do not commit generated declarations.

## Verification

- `deno task check`, `deno task lint`, `deno task fmt:check`.
- Boot with `deno task bc-dev`; declarations regenerate cleanly.
- Extend `http/e2e.hurl` and `http/e2e.json` with the acceptance criteria in the requirements
  document, including anonymous vs author vs admin paths and the last-admin guard.
- Run `deno task test:http` and `deno task test:e2e` against a throwaway Mongo.
- Re-run the existing suite; public behavior must not regress.

## Done means

- Every acceptance criterion in `back/docs/plans/02-admin-and-hero-capabilities.md` passes.
- `back/docs/summary.md` lists the new capability and the frontend can remove its workarounds for
  filters and enable the Hero and Users screens.
- The frontend owner receives: the act names, request/response examples, error strings, and the
  declaration regeneration status.
