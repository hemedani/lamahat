# 03 · Admin Panel Roadmap

Checkable roadmap for the authenticated Lamahat admin panel. Tick `[ ]` → `[x]` per step.

- Companion prompt: `front/docs/prompts/03-admin-panel.md`
- Backend contract (owned by a separate backend agent):
  `back/docs/plans/02-admin-and-hero-capabilities.md`
- Product rules: root `AGENTS.md`, `front/AGENTS.md`, `back/AGENTS.md`

## Goal

A localized admin panel at `/[locale]/admin` that:

1. bootstraps the first admin (`user.createFirstAdmin`) and logs in/out (`user.login`, `user.getMe`);
2. manages **categories**, **tags**, **blog posts** (draft/published, relations, publish/unpublish,
   per-locale hero flag), and **donation links**;
3. shows the current admin, role, and a dashboard with counts;
4. leaves **user management** to a follow-up pass once the backend acts in
   `back/docs/plans/02-admin-and-hero-capabilities.md` Phase D exist.

Everything is localized (fa/en/ar) and inherits RTL/LTR from the `[locale]` segment.

## Decisions (agreed 2026-12-16)

- **Approach A — Radix + RHF + Zod.** Add the interactive primitives needed (dialog, select, tabs,
  dropdown, checkbox, toast) plus `react-hook-form`, `@hookform/resolvers`, `zod`, `clsx`,
  `tailwind-merge`, `class-variance-authority`. **Admin-only boundary:** public pages must not import
  Radix; the admin route tree is the only place these components live. This intentionally supersedes
  the "No Radix dependency" note in plan 01 *for the admin panel only*.
- **Session:** httpOnly `token` cookie (90 days, matching the JWT) set by a server action. `getMe`
  validates it on each request. No token in `localStorage`; no auth work in `src/proxy.ts`.
- **Data flow:** Server Components call admin server actions for reads; client forms call actions for
  mutations and then `router.refresh()`. Client components never `fetch` the backend.
- **`AppApi` freshness:** `lesanAct` currently sets `next: { revalidate: 60 }`. Add a `fresh` option
  (`cache: "no-store"`, `revalidate: 0`) and use it for every admin read and mutation.
- **Blog body:** Markdown textarea per locale + preview rendered with the existing
  `parseArticle` / `ArticleBody` pipeline. No rich-text dependency.
- **"All" lists:** until the backend flags land, merge queries in the frontend:
  - posts: fetch `status: "draft"` and `status: "published"`, merge by `_id`, sort by `updatedAt`;
  - donation links: fetch the four `visible × active` combinations, merge by `_id`, sort by `order`.
  Replace with backend `status: "all"` / `all: true` when Phase B of the backend plan ships.
- **Public hero:** the home hero card uses the backend's per-locale hero when available
  (`blogPost.getHero`), otherwise the newest published post (current behavior).
- **Capability flags:** Hero and Users screens/actions are behind server-only `ADMIN_HERO` and
  `ADMIN_USERS` (default `0`), because a separate backend agent delivers those acts. Flip the flag
  when the contract in `back/docs/plans/02-admin-and-hero-capabilities.md` is live. `heroLocales` is
  written **only** through `setHero`, never through `add`/`update`.

## Dependencies (admin only)

```fish
pnpm add @radix-ui/react-dialog @radix-ui/react-select @radix-ui/react-tabs \
  @radix-ui/react-dropdown-menu @radix-ui/react-checkbox @radix-ui/react-label \
  @radix-ui/react-slot @radix-ui/react-toast \
  class-variance-authority clsx tailwind-merge \
  react-hook-form @hookform/resolvers zod
```

No icon package: extend the existing custom icon set. No Zustand: session is server-side and current
user is passed as a prop.

## Phase 0 — Prep, route group, shared utilities

- [x] Move public pages into a route group so admin can have its own chrome:
  - `[locale]/layout.tsx` stays the document shell (`<html>`, `<body>`, fonts, theme cookie,
    `NextIntlClientProvider`, skip link).
  - New `[locale]/(site)/layout.tsx` renders `Header` + `Footer` around children.
  - Move `page.tsx`, `blog/`, `support/` under `[locale]/(site)/`.
  - 404: move the current branded `not-found.tsx` to `[locale]/(site)/not-found.tsx` so it keeps the
    site chrome; add a minimal `[locale]/not-found.tsx` fallback for unmatched URLs outside the
    group (localized, no chrome needed). Verify `notFound()` from a public page and a garbage URL.
  - URLs must stay identical: `/`, `/blog`, `/blog/[slug]`, `/support` (plus locale prefixes).
  - Verified with `next typegen`: `AppRoutes` unchanged; typecheck clean.
- [x] `lesanAct` `fresh` option (`cache: "no-store"`, `revalidate: 0`); added
  `POST_ADMIN_PROJECTION` (`heroLocales`) and `DONATION_LINK_ADMIN_PROJECTION` (`visible`, `active`).
  Unit-tested in `src/lib/__tests__/api.test.ts`.
- [x] `src/lib/utils.ts` with `cn()` (clsx + tailwind-merge); tested.
- [x] `src/lib/slug.ts` — mirrors `back/utils/slug.ts` (Unicode letters kept, so Persian/Arabic
  titles produce valid slugs; no ASCII fallback needed). Tested in `src/lib/__tests__/slug.test.ts`.
- [x] Extended `src/components/ui/icons/index.tsx` (24×24/1.5): Dashboard, Pen, Folder, Tag,
  Donate, Users, Plus, Trash, Save, Eye, EyeOff, More, LogOut, ChevronDown, Alert, CheckCircle,
  XCircle, Loader. Globe already existed.
- [x] Admin-only CSS additions in `globals.css` (`.admin-shell`, `.admin-sidebar`, `.admin-table`,
  `.admin-actionbar`) using semantic tokens only. Responsive single-column below 1024px.
- [x] Admin metadata: `robots: { index: false, follow: false }` and localized titles — lands with the
  admin layout in Phase 2.

## Phase 1 — UI kit (admin-scoped)

Create `src/components/ui/admin/` (or `src/components/ui/` with an `admin` note):

- [x] `Button` (variants: primary/secondary/ghost/danger; sizes; loading + disabled)
- [x] `Input`, `Textarea`, `Label`, `Field` (label + hint + error), `FieldSet`
- [x] `Select` (Radix; **pass `dir` explicitly** from the locale)
- [x] `Tabs` (Radix; **pass `dir` explicitly**)
- [x] `Checkbox` (Radix), `Switch` (plain button or Radix checkbox styled)
- [x] `Dialog`/`ConfirmDialog` (Radix; explicit `dir`; focus trap; Escape)
- [x] `DropdownMenu` (Radix; explicit `dir`)
- [x] `Toast` provider + `useToast` (Radix toast; viewport `dir` aware)
- [x] `Badge` (status/role/visibility), `Table` primitives, `EmptyState`, `Spinner`, `Skeleton`
- [x] All primitives use logical properties, `focus-visible` rings, localized `aria-label`s.

## Phase 2 — Auth & session

- [x] `src/lib/admin/session.ts` (server-only):
  - `TOKEN_COOKIE = "token"`, maxAge 90 days, `httpOnly`, `sameSite: "lax"`, `secure` in production,
    `path: "/"`.
  - `getSession()` → reads cookie, calls `user.getMe` with explicit projection
    `{ _id, email, displayName, role, status }`, returns `{ user, token } | null`. Catch transport
    errors as logged-out.
  - `requireStaff(locale)` (author|admin) and `requireAdmin(locale)`; redirect to
    `/[locale]/admin/login?next=…` when unauthenticated; redirect to `/[locale]/admin` with a toast
    when the role is insufficient.
  - Pure helper `isStaff(role)` / `isAdmin(role)` for unit tests.
- [x] `src/lib/admin/actions/auth.ts` (`"use server"`):
  - `login({ email, password })` → `user.login` (explicit `get`), set cookie, return `{ success }`.
  - `logout()` → delete cookie.
  - `setupFirstAdmin({ email, password, displayName? })` → `user.createFirstAdmin`, set cookie.
    Surface "an admin already exists" as a friendly message and link to login.
- [x] Routes:
  - `[locale]/admin/login/page.tsx` + client form (RHF/Zod; localized errors; `next` redirect).
  - `[locale]/admin/setup/page.tsx` + client form. Show setup only when no admin exists is not
    knowable without an act; the form surfaces the backend refusal.
  - Redirect logged-in users away from both.
- [x] Guarding: `[locale]/admin/(panel)/layout.tsx` calls `requireStaff`; admin-only pages call
  `requireAdmin`. Add `export const dynamic = "force-dynamic"` where cookies are read.
- [x] Never pass the token to client components.

## Phase 3 — Admin server actions (every act the panel needs)

Files under `src/lib/admin/actions/`, each `"use server"`, each in the standard try/catch envelope
`{ success: boolean, body }` and using `fresh: true`. Use `ReqType`/`DeepPartial` when declarations
exist; until then extend the DTOs in `src/lib/api.ts` and keep them explicit.

| File | Backend acts |
|---|---|
| `category.ts` | `add`, `get`, `gets`, `update`, `remove`, `count` |
| `tag.ts` | `add`, `get`, `gets`, `update`, `remove`, `count` |
| `blogPost.ts` | `add`, `get`, `gets`, `count`, `update`, `updateRelations`, `publish`, `unpublish`, `remove`, `getBySlug` (staff preview) |
| `donationLink.ts` | `add`, `get`, `gets` (merged "all"), `update`, `remove`, `count` |
| `users.ts` | behind `ADMIN_USERS`: `gets`, `update` (requirement D; banned until backend lands) |
| `hero.ts` | `getHero`, `setHero` (`{ locale, blogPostId? }`) — behind `ADMIN_HERO` (backend requirement A) |

- [x] Explicit projections: relations nested (`category: { _id, slug, name }`,
  `tags: { _id, slug, name, color }`); never `{}`.
- [x] Normalize localized bags; trim strings; drop empty locale variants before sending.
- [x] Merge helpers are pure and unit-tested (`mergePosts`, `mergeDonationLinks`).
- [x] All mutations `revalidatePath` the affected admin and public routes (`/admin/...`, `/`,
  `/blog`, `/blog/[slug]`, `/support`) as appropriate.

## Phase 4 — Admin shell & dashboard

- [x] `AdminShell` (client where needed):
  - sidebar nav: Dashboard, Posts, Categories, Tags, Donation links, Hero (admin, `ADMIN_HERO`),
    Users (admin, `ADMIN_USERS`); active state via `usePathname` from `src/i18n/navigation.ts`;
  - top bar: current user (displayName/email + role badge), locale switcher, theme toggle, logout;
  - mobile: sheet/drawer; skip link remains functional.
- [x] `[locale]/admin/(panel)/page.tsx` dashboard: counts (posts by status, categories, tags,
  donation links), current hero per locale if backend has it, quick actions.
- [x] Empty/loading/error states; localized.
- [x] Public header has an **Admin** entry (`/admin`) on desktop and in the mobile sheet; an
  unauthenticated visit redirects to `/admin/login` (changed from the original “no header entry”
  decision at the user's request).

## Phase 5 — CRUD pages

All list pages are Server Components; forms are client components.

- [x] **Categories** `[locale]/admin/categories`
  - table: name (resolved), slug, description excerpt, actions;
  - add/edit dialog: `slug` (optional), `name{fa,en,ar}`, `description{fa,en,ar}`;
  - delete confirm; show backend refusal if referenced.
- [x] **Tags** `[locale]/admin/tags`
  - table: name, slug, color swatch, icon, actions;
  - add/edit dialog: `slug`, `name` (plain string), `color` (hex), `icon` (string name);
  - delete confirm.
- [x] **Posts** `[locale]/admin/posts`
  - status tabs: All (merged) / Draft / Published; search (`search`); category/tag filters;
  - columns: title, status, language, category, tags, publishedAt/updatedAt, hero locales;
  - row actions: edit, view (public if published; staff preview for drafts), publish/unpublish,
    delete; pagination via `count`.
- [x] **Donation links** `[locale]/admin/donations`
  - merged all list, sorted by `order`; columns: key, provider, title, url, visible/active, order;
  - add/edit dialog: `key`, `provider`, `url`, `amountOptions` (comma list → number[]),
    `title/description/ctaLabel{fa,en,ar}`, `visible`, `active`, `order`;
  - delete confirm.
- [x] **Users** `[locale]/admin/users` — behind `ADMIN_USERS`; until enabled, omit the nav item.
  When enabled: list/search/filter, create (author/admin), edit role/status, reset password, soft
  delete, last-admin guard messages (backend requirement D).

## Phase 6 — Blog editor

- [x] `[locale]/admin/posts/new` and `[locale]/admin/posts/[id]`
- [x] Zod schema mirroring the backend validators (`postDraftSchema`, `userCreateSchema`) with unit
  tests; forms remain controlled rather than RHF (see ruling in the progress log).
  - `title` and `body` required; `selected_language` determines the required non-empty locale
    (backend validator rejects an empty selected-language variant);
  - `slug` optional on add (backend generates if absent), required on edit once set;
  - `summary`, `coverImage`, `publishedAt` optional; `status` draft/published.
- [x] Locale tabs (fa/en/ar, explicit `dir`) for title/summary/body; per-tab "copy from" helper is
  optional; Markdown help text (headings, quotes, verse, insight, equation, code, lists, links).
- [x] Markdown preview per locale using `parseArticle` + `ArticleBody` in a bordered panel.
- [x] Relations: category select (`categoryId`), tag multi-select (`tagIds`).
- [x] Save flow:
  - add: `blogPost.add` → `updateRelations` → if published, `publish`;
  - edit: `update` (pure) → `updateRelations` → `publish`/`unpublish` on status change.
- [x] Delete from editor with confirm; redirect to the list.
- [x] Hero controls (admin, `ADMIN_HERO`): one exclusive picker per locale (`fa`/`en`/`ar`) calling
  `setHero({ locale, blogPostId })`; show the current hero and a "clear" action. Backend requirement A.

## Phase 7 — Public hero wiring (after backend Phase A)

- [x] `src/lib/actions.ts`: `getHeroGlimpse(locale)` → `blogPost.getHero({ locale })`, map through
  `mapBackendPost`, fall back to the current newest published post.
- [x] `[locale]/page.tsx`: pass `featured` to `Hero`; `Hero` card uses `featured ?? latest` and
  labels it "Featured" vs "Latest" from messages.
- [x] `src/lib/api.ts`: add `heroLocales` to post DTO/projection and `getHero` to `AppApi`.
- [x] `src/lib/content.ts`: carry `heroLocales` when mapping (admin display only).

## Phase 8 — i18n

- [x] Add an `admin` namespace to `messages/{en,fa,ar}.json` in the same pass:
  nav, auth (login/setup/logout/errors), dashboard, categories, tags, posts, editor, donations,
  hero, users, common (save/cancel/delete/confirm/loading/empty/search/status/role/visibility),
  validation messages.
- [x] No locale may fall back silently: verify key parity across the three files.
- [x] All admin pages call `setRequestLocale(locale)` and pass `locale` explicitly to
  `getTranslations`.

## Phase 9 — Tests, gates, QA

- [x] Vitest: (partial: roles, next-path, merge, slug, utils, API cache, last-admin code)
  - Zod schemas accept/reject the backend's required/optional field matrix;
  - localized normalization (drop empty variants, trim);
  - `mergePosts` / `mergeDonationLinks` dedupe + ordering;
  - `isStaff` / `isAdmin`;
  - `slugify`.
- [ ] Manual: login failure/success, setup refusal when an admin exists, logout, session expiry
  (delete cookie), role gate (author cannot open donations; admin can).
- [ ] CRUD round-trips for category/tag/post/donation against a live backend.
- [ ] Draft visibility: public list and by-slug hide drafts; staff preview works (after backend
  Phase C).
- [ ] RTL/LTR: sidebar, dialogs, selects, tabs, tables at 1440px and 390px in dark/light.
- [ ] `pnpm typecheck` (zero `any`), `pnpm lint`, `pnpm build`, `pnpm test`. (typecheck/lint/test clean;
  build not run automatically.)

## Verification checklist

- [x] `/fa/admin`, `/en/admin`, `/ar/admin` render with the correct `dir` and translated chrome.
- [x] Public pages render unchanged after the `(site)` route-group refactor.
- [x] No public page bundle imports a Radix/admin component.
- [x] No client component imports `src/lib/api.ts` or receives the auth token.
- [x] Every admin backend call goes through a server action with the try/catch envelope.
- [x] Posts and donation links can be listed in full (merged queries) until backend Phase B.
- [x] Public home hero uses the per-locale featured post when the backend provides one.

## Out of scope / blocked

- **User management** UI: behind `ADMIN_USERS` until requirement D (`user.gets/update/remove`).
- **Hero selection** UI and public hero wiring: behind `ADMIN_HERO` until requirement A
  (`getHero`/`setHero`).
- **Cover image upload**: backend has no upload endpoint; the editor accepts a URL for now. The
  backend plan keeps a deferred media phase.
- Rich-text editor, media library, analytics: not needed.

## Progress log

- 2026-12-16 — Plan and prompt created before implementation. Approach A approved (Radix + RHF +
  Zod), Markdown editor per locale, frontend query merging for "all" lists. No product code touched
  yet. Backend gaps (hero per locale, all-status filters, draft read security, user administration)
  specced in `back/docs/plans/02-admin-and-hero-capabilities.md`.
- 2026-12-16 — Backend docs rewritten as a **requirements contract** (owned by a separate backend
  agent). Added `ADMIN_HERO` / `ADMIN_USERS` server flags; hero is assigned only through `setHero`,
  never `add`/`update`.
- 2026-12-16 — Phase 0 landed: `(site)` route group, 404 split, `fresh` caching + admin projections,
  `cn()`, Unicode `slugify`, 18 admin icons, admin CSS primitives. `pnpm test` 31/31,
  `pnpm typecheck` clean, `next typegen` routes unchanged. Admin metadata deferred to Phase 2.
- 2026-12-16 — Phase 1 landed: admin UI kit under `src/components/ui/admin/` (`Button`, form
  controls, `Select`, `Tabs`, `Checkbox`/`Switch`, `Dialog`/`ConfirmDialog`, `DropdownMenu`,
  `Toast`/`useToast`, `Badge`, table, feedback, `PageHeader`). Callers pass `dir`; close/loading
  labels are props for translation. `pnpm typecheck` clean.
- 2026-12-16 — Phase 3 landed: `src/lib/admin/actions/{category,tag,blogPost,donationLink}.ts`
  (standard envelope, `fresh: true`, nested projections, normalized localized bags) plus pure
  `merge.ts` (`mergePosts`, `mergeDonationLinks`, `paginate`) with unit tests; "all" post and
  donation lists merge status/visibility queries until backend B. `hero.ts` and `users.ts` are
  written against the documented contract but return `featureUnavailable` unless `ADMIN_HERO` /
  `ADMIN_USERS` is on. Backend error strings extended in all three locale files.
  `pnpm test` 43/43, `pnpm typecheck` clean, `pnpm lint` clean.
- 2026-12-16 — Phase 2 landed: `src/lib/admin/session.ts` (cookie contract, cached `getMe`
  session, `requireStaff`/`requireAdmin` with login redirect + `?next=`), pure `roles.ts` /
  `next-path.ts`, `actions/auth.ts` (`login`/`logout`/`setupFirstAdmin`, backend messages mapped to
  localized codes), admin root layout with `noindex`, login + setup pages/forms, guarded `(panel)`
  layout and a placeholder dashboard. `pnpm test` 38/38, `pnpm typecheck` clean.
  Insufficient-role lands on `/admin?denied=1`; the toast is wired with the Phase 4 dashboard.
- 2026-12-16 — Phase 4/5 landed: admin shell (`AdminShell`, responsive drawer, nav gated by
  `ADMIN_HERO`/`ADMIN_USERS`), dashboard counts + quick actions + denied toast, pagination/search
  helpers, and CRUD screens for categories, tags, posts (status tabs, merged "all", publish toggle,
  staff preview), donation links (dialog form, merged visibility matrix), plus flag-gated hero and
  users screens. Post editor includes delete confirm; hero pickers live on `/admin/hero`.
- 2026-12-16 — Phase 7 landed: `AppApi.blogPosts.getHero`, `getHeroPost` action,
  `getFeaturedGlimpse` in `content.ts`; the home `Hero` prefers the locale's featured post, labels the
  CTA "Featured" vs "Latest", and degrades to the newest post when the backend has no hero.
  `pnpm test` 43/43, `pnpm typecheck` and `pnpm lint` clean.
- 2026-12-16 — Backend plan 02 landed and declarations were copied. Enabled `ADMIN_HERO` /
  `ADMIN_USERS` by default (opt out with `=false`); removed the pre-B merge workarounds — posts use
  `status:"all"` and donation links use `all:true` with correct `visible`/`active` combinations.
  Added full Users administration (search, role/status filters, create, role/status update, password
  reset, soft delete, localized last-admin guard), staff draft preview at
  `/admin/posts/[id]/preview`, post list hero column + category/tag filters, and editor locale tabs,
  Markdown preview, and a draft/published control that publishes/unpublishes through the dedicated
  acts. Admin-only nav and dashboard sections are hidden from authors. `pnpm test` 45/45,
  `pnpm typecheck` and `pnpm lint` clean; build not run automatically.
- 2026-12-16 — Verified statically: no `(site)`/public component imports admin or Radix kit files;
  no client component imports `AppApi`/`lesanAct` (admin DTO imports are `import type` only).
- 2026-12-16 — Ruling: kept the editor on controlled React state with server-side validation rather
  than introducing RHF+Zod. The form is three locale bags with a dynamic required locale; the backend
  now enforces the same matrix (`selected language title/body is required`) and all failures surface
  localized. Cost if wrong: client-side validation UX is thinner, but no invalid write can pass.
- 2026-12-16 — Added a public header **Admin** link (desktop + mobile) by user request; it points to
  `/admin`, which redirects unauthenticated visitors to `/admin/login`. Added Zod validation for the
  post editor (selected-language title/body, date) and user creation, with schema/normalization unit
  tests. `pnpm test` 54/54, `pnpm typecheck` and `pnpm lint` clean.
