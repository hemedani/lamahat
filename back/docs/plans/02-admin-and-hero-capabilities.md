# 02 · Backend Requirements from the Admin Frontend

> **Audience:** the backend implementer. This is a **requirements document**, not an
> implementation plan. It states what the Next.js admin panel and the public home page need:
> fields, request/response shapes, authorization, and acceptance criteria. Choose the internal
> design (acts, validators, indexes) yourself following `back/AGENTS.md`.
>
> **Source of truth for the client:** `front/docs/plans/03-admin-panel.md` and
> `front/docs/prompts/03-admin-panel.md`. If a contract here changes, tell the frontend; the
> typed declarations and `front/src/lib/api.ts` must change in the same pass.

## Why these changes

The admin panel can already do category/tag/post/donation CRUD with today's acts. Four gaps block
the rest:

| # | Need | Blocks |
|---|---|---|
| **A** | Choose a featured ("hero") post **per locale** | Public home hero + admin hero controls |
| **B** | List **all** posts / donation links, including drafts and hidden rows | Admin tables and counts |
| **C** | Keep **drafts confidential** while letting staff preview them | Safe staff preview; today drafts are public |
| **D** | **User administration** (list, create, edit, reset, disable) | Admin Users screen |
| **E** | **Integrity guards** (referenced category/tag, duplicate keys, empty required locale) | Clear admin error messages |
| **F** | Media upload | *Deferred; frontend uses cover-image URLs for now* |

## Global contract (do not change)

- Transport: `POST {base}/lesan`, body `{ service: "main", model, act, details: { set, get } }`.
- Auth: JWT in the `token` header, **no `Bearer` prefix**. Roles: `user < author < admin`.
- Success: `{ success: true, body }`. Failure: `{ success: false, body: { message } }` (HTTP 501).
- `gets` returns an **array**; `get`/custom acts return a single object or `null`.
- `get` projections are explicit and nested for relations; never `{}`.
- Dates are ISO-8601 strings. ObjectIds are strings on the wire.
- Localized text is `{ fa?: string, en?: string, ar?: string }`; omit empty variants.
- Never return `passwordHash`, `passwordSalt`, or `passwordIterations`.
- **Compatibility rule:** omitting a new filter must preserve today's public behavior (published
  posts only; visible **and** active donation links only). Additive changes only.

### Error messages the client maps

Return a non-empty English `message`. These exact strings are mapped to localized UI; everything
else shows a generic error, so keep them stable:

`an admin already exists` · `email or password is incorrect` · `email does not look valid` ·
`password must be at least 8 characters` · `email already exists` · `account is suspended` ·
`account is deleted` · `post not found` · `post must be published` · `slug already exists` ·
`key already exists` · `category is in use` · `tag is in use` ·
`selected language title is required` · `selected language body is required`.

## A — Per-locale hero post

### Data

Add one optional pure field to a blog post:

```ts
heroLocales?: ("en" | "fa" | "ar")[]   // absent or [] = not featured
```

- Values are unique.
- Only an **admin** changes it; `add` / `update` must not write it (authors cannot claim the hero).
- Expose it in `get` projections and in `gets` results (the admin list shows it).

### `blogPost.getHero` — public

Request:

```json
{ "set": { "locale": "fa", "fallback": true },
  "get": { "slug": 1, "title": 1, "summary": 1, "coverImage": 1, "publishedAt": 1, "heroLocales": 1 } }
```

Rules:

1. `locale` is required: `en | fa | ar`.
2. Candidates are posts with `status: "published"` **and** `locale` in `heroLocales`.
3. Pick the most recent by `publishedAt`, tie-broken by `_id` descending. Deterministic.
4. `fallback` defaults to **true**: if no featured post exists, return the most recent published
   post (preserves today's home hero). `fallback: false` returns `null`.
5. Drafts are never returned.
6. Response `body`: one post or `null` (not an empty array).

### `blogPost.setHero` — admin only

Request:

```json
{ "set": { "locale": "fa", "blogPostId": "<id>" },
  "get": { "slug": 1, "heroLocales": 1, "status": 1 } }
```

Rules:

1. `locale` required; `blogPostId` optional.
2. **Exclusive per locale:** set the locale on `blogPostId` and remove it from every other post.
3. The target must exist and be `published`; otherwise fail with `post not found` /
   `post must be published`. Clear the array field if it becomes empty.
4. No `blogPostId` (or `null`) clears the hero for that locale.
5. Idempotent; last write wins. Response: the target post after the change, or `null` when cleared.
6. Admin-only (author → forbidden).

### `blogPost.gets` / `count` addition

Accept `heroLocale?: "en" | "fa" | "ar"` as an additional filter. Combined `status` semantics below.

## B — Admin list filters

### `blogPost.gets` / `blogPost.count`

Add `status?: "draft" | "published" | "all"`.

| Value | Behavior |
|---|---|
| omitted | `published` (today's default) |
| `"draft"` / `"published"` | that status |
| `"all"` | no status filter — **staff only** (see C) |

Keep sorting (`sortBy`, `sortOrder`), search, relations, and pagination unchanged. Admin tables call
`gets` with `status:"all"` and call `count` with the same filters; both must agree.

### `donationLink.gets` / `donationLink.count`

Add `all?: boolean`.

| Value | Behavior |
|---|---|
| omitted / `false` | today's default: `visible: true` **and** `active: true` |
| `true` | no `visible`/`active` filter — **admin only** |

The admin table calls `gets({ all: true })` and sorts client-side by `order` (or server-side if you
add `sortBy: "order"`; either is acceptable if documented). `count({ all: true })` must include
hidden rows.

## C — Draft confidentiality and staff preview

Today `blogPost.get`, `gets`, `count`, and `getBySlug` accept `status:"draft"` or an arbitrary id
with no auth, so drafts are readable by anyone. Required behavior:

| Caller | `get` / `getBySlug` | `gets` / `count` |
|---|---|---|
| anonymous / role `user` | draft → `null` | `status` forced to `published`; `"all"` treated as `published` |
| `author` / `admin` | drafts visible | `draft` / `all` honored |

- Authentication must be **optional** on these reads: no token continues as anonymous; a malformed
  or expired token fails with `Invalid or expired token` (do not silently treat it as anonymous).
- `getBySlug` must not reveal whether an unpublished slug exists: return `null` for anonymous.
- Public listings and the sitemap must be unchanged for anonymous callers.
- Add acceptance tests for anonymous, author, and admin.

## D — User administration

All acts below are **admin-only** unless marked self-service. They mutate the existing `user` model
and never expose password material.

| Act | `set` | `body` |
|---|---|---|
| `user.gets` | `page?`, `limit?`, `skip?`, `search?` (email/displayName), `role?`, `status?` | array of `{ _id, email, displayName, role, status, lastLoginAt, createdAt, updatedAt }`, newest first |
| `user.count` | same filters as `gets` | number |
| `user.get` | `_id` | one user, same shape |
| `user.create` | `email`, `password`, `displayName?`, `role?` | created user (same shape) |
| `user.update` | `_id`, `displayName?`, `role?`, `status?` | updated user |
| `user.setPassword` | `_id`, `password` | `{ _id }` |
| `user.changePassword` | `currentPassword`, `newPassword` — **self-service, any authenticated role** | `{ _id }` |
| `user.remove` | `_id` | `{ _id, status: "deleted" }` |

Rules:

1. Email is trimmed and lowercased. Duplicate email → `email already exists`.
2. Password minimum 8 characters on create, set, and change.
3. `user.create` defaults to role `author`; it may create `admin` accounts (only admins call it).
4. **Last active admin guard:** refuse to demote, suspend, delete, or soft-remove the only remaining
   `admin` with `status: "active"`. Use a clear message.
5. `user.remove` is a **soft delete** (`status: "deleted"`); login for a deleted account already
   fails today.
6. `changePassword` verifies the current password (`email or password is incorrect` style message is
   fine) and does not require admin.
7. `user.update` touching `role`/`status` must be admin-only; authors cannot change roles.
8. Update `updatedAt` on every mutation.

## E — Integrity guards

| Case | Required behavior |
|---|---|
| Delete a category referenced by posts | Refuse: `category is in use` (include the count if you like) |
| Delete a tag referenced by posts | Refuse: `tag is in use` |
| Duplicate post `slug` / category or tag `slug` | `slug already exists` on add **and** update |
| Duplicate donation-link `key` | `key already exists` |
| Duplicate `user.email` | `email already exists` |
| Post whose selected-language `title` or `body` variant is empty | Refuse with the two messages above |
| `publish` without `publishedAt` | Stamp it with the current time (already done — keep it) |

The frontend pre-checks some of these for friendlier UX, but the backend is the authority; races
must still fail with these messages.

## F — Media upload (deferred, do not build yet)

The blog editor stores a **cover image URL** (`coverImage: string`). Do not add an upload endpoint
for this phase. If it is added later, the frontend needs:

- an authenticated upload (author/admin) accepting one image, max 5 MB, png/jpeg/webp;
- a random filename under `/uploads/...` and a response `{ url }`;
- the URL must be servable through the existing static path and the frontend image proxy.

## Acceptance criteria (black box)

1. `getHero({locale:"fa"})` returns the featured published post for `fa`; another locale is
   unaffected; `fallback:false` returns `null` when nothing is featured.
2. `setHero` by an author is refused; by an admin it moves the locale exclusively; clearing works;
   a draft target is refused; unpublishing removes it from `getHero`.
3. Anonymous `gets({status:"all"})` returns only published posts; an author/admin gets drafts.
4. Anonymous `getBySlug` on a draft returns `null`; an author token returns the post.
5. Anonymous `donationLink.gets()` excludes hidden/inactive rows; `all:true` with an admin token
   includes them, and `count` agrees.
6. `user.create` → login as the new account works; `user.setPassword` → old password fails, new one
   works; `changePassword` works without an admin token.
7. The last active admin cannot be demoted, suspended, or deleted; a second admin can be.
8. Deleting a referenced category/tag is refused; free ones are deleted.
9. Duplicate slug/key/email attempts return the exact messages above.
10. Existing public pages and the hurl/e2e suites still pass unchanged.

## Suggested delivery order

1. **C** (security) and **B** (filters) — unblock the admin tables and remove the frontend query
   merging; no schema change.
2. **A** (hero) — unblocks the home hero and admin hero controls.
3. **D** (users) — unblocks the Users screen.
4. **E** (guards) — improves error UX.
5. **F** — later.

After each landing, regenerate declarations and tell the frontend which flag/workaround to remove.
The frontend merges `status:draft` + `status:published` and four donation-link combinations until B;
it hides Hero controls and the Users screen until A/D.

## Documentation expectations

Update `back/docs/summary.md` and the act docs when the contracts land. Do not commit generated
`back/declarations/`. If you deviate from a shape here, write it down and notify the frontend
in the same change.

---

## Backend implementation notes & deviations (2026-12-16)

Landed in `back/` per the suggested order (C → B → A → D → E). New/changed acts:

- **A**: `blogPost.heroLocales` pure field; public `blogPost.getHero({ locale, fallback? })`;
  admin-only `blogPost.setHero({ locale, blogPostId? })` (`blogPostId` absent/`null` clears; response
  is the target post after the change, or `null` when cleared); `heroLocale` filter on
  `blogPost.gets`/`count`. `ensureIndexes` adds `{ heroLocales: 1, status: 1, publishedAt: -1 }`.
- **B**: `blogPost.gets`/`count` accept `status: "all"` + `heroLocale`;
  `donationLink.gets`/`count` accept `all: true` (admin only, otherwise `You can't do this`).
  Omitting/default filters preserves public behavior. For non-admins,
  `donationLink.gets`/`count` force `visible: true, active: true` even if hidden filters are sent.
- **C**: `optionalAuth` preAct on `blogPost.get`/`getBySlug`/`gets`/`count` and
  `donationLink.gets`/`count`. Anonymous/role `user`: draft `get`/`getBySlug` → `null`,
  `gets`/`count` force `status` to `published` (`"all"`, `"draft"` both return the published set).
  Active `author`/`admin`: drafts visible (`"draft"`/`"all"` honored).
- **D**: `user.gets`, `user.count`, `user.get`, `user.create`, `user.update`,
  `user.setPassword`, `user.changePassword` (self-service, any authenticated role),
  `user.remove` (soft delete). Password material is stripped from responses regardless of the
  requested projection. Last-active-admin refusal message: `cannot demote or remove the last active
  admin`. Email/role/status/password errors use the exact strings listed above.
- **E**: `category is in use` / `tag is in use` on delete when referenced; `slug already exists`
  on post/category/tag add **and** update; `key already exists` on donationLink add/update
  (race-safe via duplicate-key translation); `selected language title is required` /
  `selected language body is required` on post add/update when the selected-language variant is
  empty or whitespace.

### Deviation (frontend must sync)

- **`count` acts return a bare number, not `{ count }`.** All `count` acts (`blogPost`, `category`,
  `tag`, `donationLink`, plus new `user.count`) now return the number directly as `body`, matching
  the frontend's `lesanAct<number>` signature and existing `typeof total === "number"` checks.
  The existing `http/e2e.hurl` assertion was updated accordingly (`body == 1`).
- Also note `post not found` is now used by `blogPost.update`/`publish`/`unpublish`/`setHero`
  (previously internal `blogPost not found` in some paths), matching the client error map.
