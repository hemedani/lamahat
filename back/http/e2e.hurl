# ════════════════════════════════════════════════════════════════
# Lamahat Backend — Hurl smoke suite
# ════════════════════════════════════════════════════════════════
# Transport: Lesan 0.2.4 accepts ONLY `POST {{serverAddress}}/lesan` with a
#   `{ service, model, act, details }` body (no `/model/act` path form).
# Auth: JWT in the `token` header (no Bearer).
# Self-contained: the suite creates its own admin via `createFirstAdmin` — no
#   `deno task seed` required. Re-runs need a FRESH database (fixed emails
#   collide on the unique index and createFirstAdmin refuses once an admin exists).
#
# Run: hurl --test --variables-file vars.env e2e.hurl
#   (override port if needed: --variables serverAddress=http://localhost:1411)
# ════════════════════════════════════════════════════════════════

# ── setup: create the first admin (self-contained bootstrap) ────
# One-time: succeeds only while no admin exists. Re-runs need a fresh DB.
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "user",
  "act": "createFirstAdmin",
  "details": {
    "set": { "email": "admin@lamahat.ir", "password": "password123", "displayName": "Lamahat Admin" },
    "get": { "token": 1, "user": { "_id": 1, "role": 1 } }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['user']['role']" == "admin"

# ── setup: login the admin ──────────────────────────────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "user",
  "act": "login",
  "details": {
    "set": { "email": "admin@lamahat.ir", "password": "password123" },
    "get": { "token": 1, "user": { "_id": 1, "role": 1 } }
  }
}

HTTP 200
[Asserts]
jsonpath "$.success" == true
jsonpath "$['body']['user']['role']" == "admin"
[Captures]
token: jsonpath "$['body']['token']"
adminId: jsonpath "$['body']['user']['_id']"

# ── register a plain reader (for RBAC denial) ───────────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "user",
  "act": "register",
  "details": {
    "set": { "email": "reader@lamahat.ir", "password": "password123", "displayName": "Reader" },
    "get": { "token": 1, "user": { "_id": 1, "role": 1 } }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['user']['role']" == "user"
[Captures]
readerToken: jsonpath "$['body']['token']"

# ── RBAC denial: reader cannot create a category ────────────────
POST {{serverAddress}}/lesan
token: {{readerToken}}
{
  "service": "main",
  "model": "category",
  "act": "add",
  "details": {
    "set": { "name": { "en": "Denied", "fa": "رد شده" } },
    "get": { "_id": 1 }
  }
}

HTTP 501
[Asserts]
jsonpath "$.success" == false

# ── RBAC denial: no token ───────────────────────────────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "category",
  "act": "add",
  "details": {
    "set": { "name": { "en": "NoToken" } },
    "get": { "_id": 1 }
  }
}

HTTP 501
[Asserts]
jsonpath "$.success" == false

# ── category.add (admin) ────────────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "category",
  "act": "add",
  "details": {
    "set": { "name": { "en": "Development", "fa": "توسعه", "ar": "تطوير" } },
    "get": { "_id": 1, "slug": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$.success" == true
jsonpath "$['body']['slug']" == "development"
[Captures]
catId: jsonpath "$['body']['_id']"

# ── tag.add ×2 ──────────────────────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "tag",
  "act": "add",
  "details": { "set": { "name": "lesan" }, "get": { "_id": 1, "slug": 1 } }
}

HTTP 200
[Captures]
tagId1: jsonpath "$['body']['_id']"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "tag",
  "act": "add",
  "details": { "set": { "name": "open-source" }, "get": { "_id": 1, "slug": 1 } }
}

HTTP 200
[Captures]
tagId2: jsonpath "$['body']['_id']"

# ── blogPost.add (with category + tags relations) ───────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "add",
  "details": {
    "set": {
      "selected_language": "en",
      "title": { "en": "Lesan framework", "fa": "لسان" },
      "body": { "en": "intro", "fa": "مقدمه" },
      "categoryId": "{{catId}}",
      "tagIds": ["{{tagId1}}", "{{tagId2}}"]
    },
    "get": { "_id": 1, "slug": 1, "status": 1, "category": { "slug": 1 }, "tags": { "name": 1 } }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['status']" == "draft"
jsonpath "$['body']['category']['slug']" == "development"
jsonpath "$['body']['tags']" count == 2
[Captures]
postId: jsonpath "$['body']['_id']"
postSlug: jsonpath "$['body']['slug']"

# ── blogPost.gets (public) — draft hidden ───────────────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "gets",
  "details": { "set": { "page": 1, "limit": 50 }, "get": { "slug": 1, "status": 1 } }
}

HTTP 200
[Asserts]
jsonpath "$['body']" count == 0

# ── blogPost.update (pure field) ────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "update",
  "details": {
    "set": { "_id": "{{postId}}", "title": { "en": "Lesan v2", "fa": "لسان" } },
    "get": { "slug": 1, "title": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['title']['en']" == "Lesan v2"

# ── blogPost.updateRelations (clear tags) ───────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "updateRelations",
  "details": { "set": { "_id": "{{postId}}", "tagIds": [] }, "get": { "tags": { "name": 1 } } }
}

HTTP 200
[Asserts]
jsonpath "$['body']['tags']" count == 0

# ── blogPost.publish ────────────────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "publish",
  "details": { "set": { "_id": "{{postId}}" }, "get": { "status": 1, "publishedAt": 1 } }
}

HTTP 200
[Asserts]
jsonpath "$['body']['status']" == "published"

# ── blogPost.gets (public) — published now visible ──────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "gets",
  "details": { "set": { "page": 1, "limit": 50 }, "get": { "slug": 1, "status": 1 } }
}

HTTP 200
[Asserts]
jsonpath "$['body']" count == 1

# ── blogPost.getBySlug ──────────────────────────────────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "getBySlug",
  "details": { "set": { "slug": "{{postSlug}}" }, "get": { "slug": 1, "title": 1 } }
}

HTTP 200
[Asserts]
jsonpath "$['body']['slug']" == "{{postSlug}}"

# ── blogPost.count (published) ──────────────────────────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "count",
  "details": { "set": {} }
}

HTTP 200
[Asserts]
jsonpath "$['body']['count']" == 1

# ── category.get — one-directional reverse (posts) embedded ─────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "category",
  "act": "get",
  "details": { "set": { "_id": "{{catId}}" }, "get": { "slug": 1, "posts": { "slug": 1 } } }
}

HTTP 200
[Asserts]
jsonpath "$['body']['posts']" count == 1

# ── donationLink.add (admin) ────────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "donationLink",
  "act": "add",
  "details": {
    "set": {
      "key": "e2e-link",
      "url": "https://lamahat.ir/donate",
      "provider": "card",
      "title": { "en": "Support", "fa": "حمایت", "ar": "ادعم" },
      "description": { "en": "Back the work", "fa": "از ما حمایت کنید", "ar": "ادعمنا" },
      "order": 1
    },
    "get": { "_id": 1, "key": 1 }
  }
}

HTTP 200
[Captures]
dlId: jsonpath "$['body']['_id']"

# ── donationLink.gets (public) — created link visible ───────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "donationLink",
  "act": "gets",
  "details": { "set": { "page": 1, "limit": 10 }, "get": { "key": 1, "order": 1 } }
}

HTTP 200
[Asserts]
jsonpath "$['body']" count >= 1

# ── blogPost.remove (admin) ─────────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "remove",
  "details": { "set": { "_id": "{{postId}}" } }
}

HTTP 200
[Asserts]
jsonpath "$.success" == true

# ── category.remove (admin) ─────────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "category",
  "act": "remove",
  "details": { "set": { "_id": "{{catId}}" } }
}

HTTP 200
[Asserts]
jsonpath "$.success" == true
