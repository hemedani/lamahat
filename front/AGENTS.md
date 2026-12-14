# AGENTS.md — Lamahat frontend (Next.js)

Agent rules for the **`front/`** workspace of Lamahat: a multilingual (en / fa / ar) blog + donation-hub
UI on the Next.js App Router. Read the root `../AGENTS.md` first — it is authoritative. This file wins
for frontend-sector detail.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

- **Framework**: Next.js (latest, App Router, Server Components by default) · React · TypeScript
- **Styling**: Tailwind CSS · **next-intl** for i18n · optional shadcn/ui (Radix primitives) later
- **API**: **Server Actions only** — never a direct client `fetch` to the backend
- **Package manager**: **pnpm only** (never npm/yarn) — matches every sibling Lesan project
- **Locales**: `en`, `fa` (default), `ar` — `fa`/`ar` RTL, `en` LTR

---

## 1. Layout

```
front/
├── next.config.ts         # createNextIntlPlugin + image remote proxying + serverActions
├── src/
│   ├── middleware.ts      # next-intl locale negotiation
│   ├── i18n/
│   │   ├── routing.ts     # locales, defaultLocale, dirFor()
│   │   ├── request.ts     # getRequestConfig (explicit locale)
│   │   └── navigation.ts  # typed Link / redirect / usePathname / useRouter
│   ├── app/
│   │   ├── globals.css
│   │   └── [locale]/
│   │       ├── layout.tsx   # <html lang dir> + NextIntlClientProvider + generateStaticParams
│   │       ├── page.tsx     # landing
│   │       └── support/page.tsx  # Philosophy + Contribution Links
│   ├── lib/
│   │   ├── api.ts           # AppApi — server-only typed backend channel
│   │   └── actions.ts       # "use server" actions calling AppApi
│   ├── types/declarations/  # generated ReqType / DeepPartial (from back/scripts/gen-types)
│   └── components/ui/icons/ # scalable SVG icon set
└── messages/{en,fa,ar}.json
```

---

## 2. Server Actions architecture (Lesan integration)

Server Actions are the **exclusive** method for backend communication. They give security (server-side
execution), type safety (generated `ReqType`), and consistent `{ success, body }` handling.

### Standard action pattern

```ts
"use server";
import { AppApi } from "@/lib/api";
import type { ReqType, DeepPartial } from "@/types/declarations/selectInp";
import { cookies } from "next/headers";

export const gets = async (
  data: ReqType["main"]["blogPost"]["gets"]["set"],
  getSelection?: DeepPartial<ReqType["main"]["blogPost"]["gets"]["get"]>,
) => {
  try {
    const token = (await cookies()).get("token")?.value;
    return await AppApi(undefined, token).send({
      service: "main",
      model: "blogPost",
      act: "gets",
      details: { set: data, get: getSelection ?? {} },
    });
  } catch (error: unknown) {
    return { success: false, body: { message: error instanceof Error ? error.message : "خطا" } };
  }
};
```

**Rules**

1. **Every** backend call is a Server Action; client components never `fetch` the backend.
2. Wrap every action in `try…catch(error: unknown)` returning `{ success: false, body: { message } }`
   so the Next.js process never crashes and forms can show the error.
3. Type with `ReqType` + `DeepPartial` from the generated declarations — **no `any`, no hand-written
   DTOs** once declarations exist.
4. Keep actions thin; put business logic in Server Components.
5. Auth token is sent in the **`token` header (no `Bearer`)** and read from the `httpOnly` cookie
   named `token`.

### Response envelope

All Lesan actions return `{ success: boolean, body: ... }`.

- `act: "get"` / `"gets"` → `body` is an **array**; access `response.body[0]` for a single record.
- Custom-named acts (`getMe`, `getBySlug`, …) → `body` is a **single object** / custom shape.
- `success: true` + empty array means the query matched nothing; an error means the request shape is
  wrong. Distinguish before debugging.

### Field naming conventions

| Where | Convention | Example |
|---|---|---|
| `get` projection | nested objects for relations, **not** camelCase ids | `{ _id: 1, category: { _id: 1, name: 1 } }` |
| `set` in add/update | camelCase ids | `{ categoryId: "…", tagIds: ["…"] }` |
| `filter` / `sort` (backend) | dot notation on embedded relations | `{ "category._id": "…" }` |

- Be explicit with `get`; avoid `{}` (aggregation acts reject an empty projection — see `back/AGENTS.md`
  §3.9). Over-specifying is safe; under-specifying is not.
- **Read an embedded single relation NESTED**: a projection of `{ "user._id": 1 }` yields
  `{ user: { _id } }`, so the code path is `doc.user._id`, never `doc["user._id"]`.

---

## 3. i18n & RTL/LTR

- **`next-intl`** with locales `["en","fa","ar"]`, default **`fa`**. Routing in `src/i18n/routing.ts`,
  request config in `request.ts`, typed navigation in `navigation.ts`.
- **Always pass `locale` explicitly** to `getTranslations({ locale, namespace })` in Server Components —
  never rely on an implicit locale. Call `setRequestLocale(locale)` in every page/layout for static
  rendering.
- **Add every new key to all three `messages/*.json`** in the same pass. A key missing from one locale
  silently falls back to the default.
- Use the **typed navigation** (`Link`, `redirect`, `usePathname`) from `src/i18n/navigation.ts`, not
  `next/link` / `next/navigation`, so the locale prefix is preserved.

### Direction

- `<html lang={locale} dir={dirFor(locale)}>` in `[locale]/layout.tsx` (`fa`/`ar` → `rtl`, `en` →
  `ltr`).
- **Logical CSS properties only**: `ps-`/`pe-`/`ms-`/`me-`/`start-`/`end-`/`text-start`/`text-end`.
  Never `left`/`right` or physical padding/margin.
- **RTL gotcha**: some Radix primitives (`Tabs`, `NavigationMenu`, `Slider`) default to `dir="ltr"` even
  under an RTL `<html>`. **Always pass `dir` explicitly**:

  ```tsx
  const isRTL = locale === "fa" || locale === "ar";
  <Tabs defaultValue="list" dir={isRTL ? "rtl" : "ltr"} />
  ```

- Persian/Arabic scripture or translation text is composed under `LayoutDirection.Rtl` regardless of
  app chrome; only chrome follows locale.

---

## 4. Icons (custom, scalable)

`src/components/ui/icons/` holds typed React SVG components sharing strict rules:

- `viewBox="0 0 24 24"`, one project `stroke-width` constant (**1.5**), `stroke="currentColor"`,
  `fill="none"`, `strokeLinecap/LineJoin="round"`.
- Optically centred within the 24×24 grid; optimised paths (minimal nodes, no stray transforms).
- Props extend `SVGProps<SVGSVGElement>` with an optional `size` (default 24) so color/size/className
  stay overridable. Never hardcode a fill color.

---

## 5. Images

- Use `next/image` (`<Image>`), not `<img>`. Configure allowed hosts in `next.config.ts`
  (`images.remotePatterns`).
- For backend-served uploads, proxy via `/api/image-proxy?path=uploads/<type>/<name>` and build the URL
  from **`file.name`** (the on-disk filename), **not `file._id`** — using `_id` yields broken images.
  Add `unoptimized` for proxied images to avoid private-IP detection.

---

## 6. Commands

```fish
# from front/
pnpm install
pnpm dev          # http://localhost:3000  (backend must run: cd ../back && deno task bc-dev)
pnpm build
pnpm start
pnpm typecheck    # tsc --noEmit
pnpm lint
```

Do **not** automatically run dev servers or builds — provide the commands and wait for an explicit
request.

---

## 7. Done criteria

A frontend change is done when `pnpm typecheck` is clean (**zero `any`**), `pnpm build` passes, and all
three locale prefixes render with the correct `dir` and translated chrome. Then tick the relevant box
in `docs/plans/01-frontend-scaffolding.md` and append a dated progress note.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
