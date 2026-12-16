# 03 · Meta-Prompt — Lamahat Admin Panel

> Hand this to any capable coding model continuing the work. Read, in order:
> `front/docs/plans/03-admin-panel.md`, this file, then root `AGENTS.md`, `front/AGENTS.md`, and the
> relevant sections of `back/AGENTS.md`. Where code and docs disagree, **code wins** — then fix the
> docs.

## Role

Senior Next.js App Router engineer with admin-panel and i18n/RTL experience. Structural correctness
first (types, server/client boundary, auth, data flow), craft second (calm, editorial admin UI that
belongs to Lamahat, not a generic dashboard template).

## Context

Lamahat is a multilingual (fa default, en, ar) blog + donation hub. Public pages already exist and
must not regress. The backend is Deno + Lesan; the frontend talks to it **only** through Server
Actions backed by `src/lib/api.ts`. The admin panel is new.

Backend acts that exist today:

- `user`: `register`, `login`, `getMe`, `createFirstAdmin` — **no user list/update/remove acts**.
- `category`: add, get, gets, update, remove, count.
- `tag`: add, get, gets, update, remove, count.
- `blogPost`: add, get, getBySlug, gets, count, update, updateRelations, publish, unpublish, remove.
- `donationLink`: add, get, gets, update, remove, count.

Missing backend capabilities are documented as a contract in
`back/docs/plans/02-admin-and-hero-capabilities.md`; a separate backend agent implements it. Do not
invent backend calls that do not exist. Until they land, keep the Hero and Users screens behind the
server flags `ADMIN_HERO` and `ADMIN_USERS` (default off).

## Non-negotiable rules

1. **Server Actions only.** Client components never `fetch` the Lesan API and never import
   `src/lib/api.ts`. Every admin action lives in a `"use server"` module under
   `src/lib/admin/actions/`, calls `lesanAct`/`AppApi`, and returns `{ success, body }` from a
   `try…catch (error: unknown)`.
2. **No `any`.** Strict TypeScript. Use generated `ReqType`/`DeepPartial` when available; otherwise
   extend the existing DTOs in `src/lib/api.ts`.
3. **Token handling.** Read the httpOnly `token` cookie on the server; write it only in auth server
   actions. Never send the token to a client component, never store it in `localStorage`.
4. **Fresh admin data.** `lesanAct` currently revalidates every 60s. Add a `fresh` option that uses
   `cache: "no-store"` / `revalidate: 0` and use it for every admin read and mutation.
5. **i18n.** Every admin string comes from the `admin` namespace in all three
   `messages/{en,fa,ar}.json` files, added in the same pass. Pass `locale` explicitly to
   `getTranslations`; call `setRequestLocale(locale)` in every admin page/layout.
6. **RTL/LTR.** Logical CSS only (`ps/pe/ms/me/start/end/text-start/text-end`). Radix primitives
   (`Tabs`, `Select`, `DropdownMenu`, `Dialog`) **must receive `dir` explicitly**; they default to
   LTR even under an RTL `<html>`.
7. **Dependency boundary.** Radix/RHF/Zod are admin-only. Public pages must not import them; verify
   the public bundle is unaffected.
8. **Icons.** Extend `src/components/ui/icons/index.tsx`: `viewBox="0 0 24 24"`, `stroke-width 1.5`,
   `currentColor`, `fill="none"`, round caps/joins, props extend `SVGProps` + optional `size`.
9. **Theme.** Use the existing semantic tokens (`--bg`, `--bg-elevated`, `--ink`, `--muted`,
   `--line`, `--surface`, accent variables). No hardcoded palette colors; both Observatory (dark)
   and Manuscript (light) must work.
10. **Do not run dev servers or builds automatically.** Provide commands; the human runs them unless
    they explicitly ask you to.

## Architecture to build

```
src/lib/admin/
├── session.ts                 # getSession, requireStaff, requireAdmin, isStaff/isAdmin, cookie contract
├── schemas.ts                 # Zod schemas for category/tag/post/donation + localized helpers
├── normalize.ts               # trim/drop-empty localized bags, number[] parsing
├── merge.ts                   # mergePosts, mergeDonationLinks
├── __tests__/
└── actions/
    ├── auth.ts                # login, logout, setupFirstAdmin
    ├── category.ts            # add/get/gets/update/remove/count
    ├── tag.ts
    ├── blogPost.ts            # add/get/gets/count/update/updateRelations/publish/unpublish/remove
    ├── donationLink.ts        # add/get/gets(merged)/update/remove/count
    ├── user.ts                # existing acts only
    ├── hero.ts                # getHero/setHero — gated by ADMIN_HERO
    └── features.ts            # server flags: ADMIN_HERO, ADMIN_USERS

src/app/[locale]/admin/
├── login/page.tsx
├── setup/page.tsx
└── (panel)/
    ├── layout.tsx             # requireStaff + AdminShell
    ├── page.tsx               # dashboard
    ├── posts/page.tsx
    ├── posts/new/page.tsx
    ├── posts/[id]/page.tsx
    ├── categories/page.tsx
    ├── tags/page.tsx
    ├── donations/page.tsx
    ├── hero/page.tsx          # ADMIN_HERO
    └── users/page.tsx         # ADMIN_USERS
```

Route-group prep: move public pages under `[locale]/(site)/` with a site chrome layout so admin does
not render the public Header/Footer. URLs must not change.

## Key contracts

### Session cookie

```ts
const TOKEN_COOKIE = "token";
// maxAge 90 days (JWT exp), httpOnly, sameSite "lax", secure in production, path "/"
```

`getSession()` calls `user.getMe` with
`get: { _id: 1, email: 1, displayName: 1, role: 1, status: 1 }` and returns `null` on any transport
or auth failure. Roles: `user` | `author` | `admin`. Staff = author|admin; admin-only pages =
donations, hero, users.

### Lists until backend Phase B

- Posts: query `status: "draft"` and `status: "published"`, merge by `_id`, sort by `updatedAt`
  desc. Counts from `blogPost.count` per status.
- Donation links: query `{visible,active}` for all four combinations with `limit: 50`, merge by
  `_id`, sort by `order` then `_id`. This is a temporary workaround.
- Never show hidden/inactive data on public pages; admin lists may show it with badges.

### Post save flow

1. `add` (pure fields incl. `status`) → `updateRelations` (`categoryId`, `tagIds`);
2. `update` → `updateRelations`;
3. `publish` / `unpublish` when the status toggles;
4. admin-only hero assignment is a **separate** `setHero({ locale, blogPostId })` call per locale —
   `heroLocales` is never sent through `add`/`update`.
Backend `add` requires `title` and `body` (`localizedText`), and the selected-language variant must be
non-empty. Replicate this in Zod with a clear localized error.

### Markdown preview

Use `parseArticle` from `src/lib/markdown.ts` and `ArticleBody` from
`src/components/blog/ArticleBody.tsx`. Never use `dangerouslySetInnerHTML`.

## UX requirements

- Calm, editorial admin aligned with the Observatory/Manuscript themes: generous spacing, thin
  rules, small uppercase eyebrow labels, accent used sparingly for state.
- Tables collapse to cards on mobile; dialogs are full-width on small screens.
- Clear destructive confirmations (dialog with the record name), optimistic-free flows
  (`router.refresh()` after success), toast on success/failure.
- Forms: inline field errors, save button disabled while pending, server errors surfaced in a form
  banner. Unsaved-changes guard on the post editor if feasible.
- Empty states explain the next action, not just "no data".
- Login/setup pages are centered, minimal, and localized.

## Gates and done criteria

```fish
pnpm typecheck   # zero any
pnpm lint
pnpm build
pnpm test
```

Done when: all three locale prefixes render the panel with correct `dir` and translated chrome; the
public site is unchanged; CRUD round-trips work against a live backend; drafts stay hidden publicly;
no client component imports the backend or receives the token; typecheck/build/tests pass.

## Documentation discipline

After each meaningful task, tick the matching boxes in `front/docs/plans/03-admin-panel.md` and append
a dated progress-log line. When the backend contract changes, update `front/docs/summary.md`,
`src/lib/api.ts` DTOs, and the plan/prompt pair in the same pass.
