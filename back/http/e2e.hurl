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
jsonpath "$['body']" == 1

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

# ════════════════════════════════════════════════════════════════
# 02 — Admin users, hero, list filters, draft confidentiality, guards
# ════════════════════════════════════════════════════════════════

# ── user.create (admin) — normalised email, no password material ─
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "create",
  "details": {
    "set": {
      "email": " Author@Lamahat.ir ",
      "password": "authorpass123",
      "displayName": "Author One",
      "role": "author"
    },
    "get": {
      "_id": 1, "email": 1, "displayName": 1, "role": 1, "status": 1,
      "passwordHash": 1, "passwordSalt": 1, "passwordIterations": 1
    }
  }
}

HTTP 200
[Asserts]
jsonpath "$.success" == true
jsonpath "$['body']['email']" == "author@lamahat.ir"
jsonpath "$['body']['role']" == "author"
jsonpath "$['body']['status']" == "active"
jsonpath "$['body']['passwordHash']" not exists
jsonpath "$['body']['passwordSalt']" not exists
jsonpath "$['body']['passwordIterations']" not exists
[Captures]
authorId: jsonpath "$['body']['_id']"

# ── login the created author ────────────────────────────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "user",
  "act": "login",
  "details": {
    "set": { "email": "author@lamahat.ir", "password": "authorpass123" },
    "get": { "token": 1, "user": { "_id": 1, "role": 1 } }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['user']['role']" == "author"
[Captures]
authorToken: jsonpath "$['body']['token']"

# ── user.create duplicate email (case/space normalised) ─────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "create",
  "details": {
    "set": { "email": "AUTHOR@lamahat.ir", "password": "authorpass123" }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "email already exists"

# ── user.create invalid email ───────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "create",
  "details": {
    "set": { "email": "not-an-email", "password": "authorpass123" }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "email does not look valid"

# ── user.create short password ──────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "create",
  "details": {
    "set": { "email": "shortpass@lamahat.ir", "password": "short" }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "password must be at least 8 characters"

# ── user.create default role is author ──────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "create",
  "details": {
    "set": { "email": "defaultrole@lamahat.ir", "password": "defaultpass123" },
    "get": { "_id": 1, "email": 1, "role": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['role']" == "author"
[Captures]
defaultUserId: jsonpath "$['body']['_id']"

# ── RBAC: author cannot list users ──────────────────────────────
POST {{serverAddress}}/lesan
token: {{authorToken}}
{
  "service": "main",
  "model": "user",
  "act": "gets",
  "details": { "set": { "page": 1, "limit": 10 }, "get": { "_id": 1 } }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "You can't do this"

# ── user.gets (admin, filtered) ─────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "gets",
  "details": {
    "set": { "page": 1, "limit": 10, "role": "author", "status": "active" },
    "get": {
      "_id": 1, "email": 1, "displayName": 1, "role": 1, "status": 1,
      "lastLoginAt": 1, "createdAt": 1, "updatedAt": 1
    }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']" count == 2
jsonpath "$['body'][0]['passwordHash']" not exists
jsonpath "$['body'][0]['passwordSalt']" not exists

# ── user.gets search ────────────────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "gets",
  "details": {
    "set": { "page": 1, "limit": 10, "search": "defaultrole" },
    "get": { "_id": 1, "email": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']" count == 1
jsonpath "$['body'][0]['email']" == "defaultrole@lamahat.ir"

# ── user.count (admin) ──────────────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "count",
  "details": { "set": { "role": "author" } }
}

HTTP 200
[Asserts]
jsonpath "$['body']" == 2

# ── user.get (admin) ────────────────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "get",
  "details": {
    "set": { "_id": "{{authorId}}" },
    "get": { "_id": 1, "email": 1, "role": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['email']" == "author@lamahat.ir"

# ── user.update (admin) ─────────────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "update",
  "details": {
    "set": { "_id": "{{authorId}}", "displayName": "Author Renamed" },
    "get": { "_id": 1, "displayName": 1, "role": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['displayName']" == "Author Renamed"

# ── changePassword self-service (author, wrong current) ─────────
POST {{serverAddress}}/lesan
token: {{authorToken}}
{
  "service": "main",
  "model": "user",
  "act": "changePassword",
  "details": {
    "set": { "currentPassword": "wrong-password", "newPassword": "newauthorpass456" }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "email or password is incorrect"

# ── changePassword self-service (author, success) ───────────────
POST {{serverAddress}}/lesan
token: {{authorToken}}
{
  "service": "main",
  "model": "user",
  "act": "changePassword",
  "details": {
    "set": { "currentPassword": "authorpass123", "newPassword": "newauthorpass456" }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['_id']" == "{{authorId}}"

# ── old password fails, new password logs in ────────────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "user",
  "act": "login",
  "details": {
    "set": { "email": "author@lamahat.ir", "password": "authorpass123" }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "email or password is incorrect"

POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "user",
  "act": "login",
  "details": {
    "set": { "email": "author@lamahat.ir", "password": "newauthorpass456" },
    "get": { "token": 1 }
  }
}

HTTP 200
[Captures]
authorToken: jsonpath "$['body']['token']"

# ── changePassword self-service (reader role `user` allowed) ────
POST {{serverAddress}}/lesan
token: {{readerToken}}
{
  "service": "main",
  "model": "user",
  "act": "changePassword",
  "details": {
    "set": { "currentPassword": "password123", "newPassword": "readerpass456" }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['_id']" exists

# ── user.setPassword (admin reset) ──────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "setPassword",
  "details": {
    "set": { "_id": "{{authorId}}", "password": "adminreset789" }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['_id']" == "{{authorId}}"

# ── admin-set password works ────────────────────────────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "user",
  "act": "login",
  "details": {
    "set": { "email": "author@lamahat.ir", "password": "adminreset789" },
    "get": { "token": 1 }
  }
}

HTTP 200
[Captures]
authorToken: jsonpath "$['body']['token']"

# ── last active admin cannot be demoted/suspended/removed ───────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "update",
  "details": { "set": { "_id": "{{adminId}}", "role": "author" } }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "cannot demote or remove the last active admin"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "update",
  "details": { "set": { "_id": "{{adminId}}", "status": "suspended" } }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "cannot demote or remove the last active admin"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "remove",
  "details": { "set": { "_id": "{{adminId}}" } }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "cannot demote or remove the last active admin"

# ── a second admin can be demoted ───────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "create",
  "details": {
    "set": {
      "email": "admin2@lamahat.ir",
      "password": "admin2pass123",
      "role": "admin"
    },
    "get": { "_id": 1, "role": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['role']" == "admin"
[Captures]
admin2Id: jsonpath "$['body']['_id']"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "update",
  "details": {
    "set": { "_id": "{{admin2Id}}", "role": "author" },
    "get": { "_id": 1, "role": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['role']" == "author"

# ── user.remove is a soft delete ────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "user",
  "act": "remove",
  "details": { "set": { "_id": "{{defaultUserId}}" } }
}

HTTP 200
[Asserts]
jsonpath "$['body']['_id']" == "{{defaultUserId}}"
jsonpath "$['body']['status']" == "deleted"

POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "user",
  "act": "login",
  "details": {
    "set": { "email": "defaultrole@lamahat.ir", "password": "defaultpass123" }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "account is deleted"

# ── blogPost.add ×2 published (for hero) ────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "add",
  "details": {
    "set": {
      "slug": "hero-one",
      "selected_language": "en",
      "status": "published",
      "publishedAt": "2026-01-01T00:00:00.000Z",
      "title": { "en": "Hero One" },
      "body": { "en": "Body one" }
    },
    "get": { "_id": 1, "slug": 1, "status": 1, "heroLocales": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['slug']" == "hero-one"
[Captures]
hero1Id: jsonpath "$['body']['_id']"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "add",
  "details": {
    "set": {
      "slug": "hero-two",
      "selected_language": "en",
      "status": "published",
      "publishedAt": "2026-02-01T00:00:00.000Z",
      "title": { "en": "Hero Two" },
      "body": { "en": "Body two" }
    },
    "get": { "_id": 1, "slug": 1 }
  }
}

HTTP 200
[Captures]
hero2Id: jsonpath "$['body']['_id']"

# ── blogPost.add draft ──────────────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "add",
  "details": {
    "set": {
      "slug": "hero-draft",
      "selected_language": "en",
      "title": { "en": "Draft Post" },
      "body": { "en": "Draft body" }
    },
    "get": { "_id": 1, "slug": 1, "status": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['status']" == "draft"
[Captures]
draftId: jsonpath "$['body']['_id']"

# ── getHero fallback:false with no hero → null ──────────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "getHero",
  "details": {
    "set": { "locale": "fa", "fallback": false },
    "get": { "slug": 1, "title": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']" == null

# ── getHero default fallback → most recent published ────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "getHero",
  "details": {
    "set": { "locale": "fa" },
    "get": { "slug": 1, "title": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['slug']" == "hero-two"

# ── draft confidentiality: anonymous vs author (gets) ───────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "gets",
  "details": {
    "set": { "status": "all", "page": 1, "limit": 50 },
    "get": { "slug": 1, "status": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']" count == 2

POST {{serverAddress}}/lesan
token: {{authorToken}}
{
  "service": "main",
  "model": "blogPost",
  "act": "gets",
  "details": {
    "set": { "status": "all", "page": 1, "limit": 50 },
    "get": { "slug": 1, "status": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']" count == 3

# ── anonymous status:draft is forced to published ───────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "gets",
  "details": {
    "set": { "status": "draft", "page": 1, "limit": 50 },
    "get": { "slug": 1, "status": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']" count == 2
jsonpath "$['body'][0]['status']" == "published"
jsonpath "$['body'][1]['status']" == "published"

# ── draft confidentiality: get / getBySlug ──────────────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "get",
  "details": { "set": { "_id": "{{draftId}}" }, "get": { "slug": 1, "status": 1 } }
}

HTTP 200
[Asserts]
jsonpath "$['body']" == null

POST {{serverAddress}}/lesan
token: {{authorToken}}
{
  "service": "main",
  "model": "blogPost",
  "act": "get",
  "details": { "set": { "_id": "{{draftId}}" }, "get": { "slug": 1, "status": 1 } }
}

HTTP 200
[Asserts]
jsonpath "$['body']['slug']" == "hero-draft"

POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "getBySlug",
  "details": { "set": { "slug": "hero-draft" }, "get": { "slug": 1 } }
}

HTTP 200
[Asserts]
jsonpath "$['body']" == null

POST {{serverAddress}}/lesan
token: {{authorToken}}
{
  "service": "main",
  "model": "blogPost",
  "act": "getBySlug",
  "details": { "set": { "slug": "hero-draft" }, "get": { "slug": 1 } }
}

HTTP 200
[Asserts]
jsonpath "$['body']['slug']" == "hero-draft"

# ── reader (role user) is not staff ─────────────────────────────
POST {{serverAddress}}/lesan
token: {{readerToken}}
{
  "service": "main",
  "model": "blogPost",
  "act": "gets",
  "details": {
    "set": { "status": "all", "page": 1, "limit": 50 },
    "get": { "slug": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']" count == 2

POST {{serverAddress}}/lesan
token: {{readerToken}}
{
  "service": "main",
  "model": "blogPost",
  "act": "getBySlug",
  "details": { "set": { "slug": "hero-draft" }, "get": { "slug": 1 } }
}

HTTP 200
[Asserts]
jsonpath "$['body']" == null

# ── malformed token fails (not silent anonymous) ────────────────
POST {{serverAddress}}/lesan
token: not.a.jwt
{
  "service": "main",
  "model": "blogPost",
  "act": "gets",
  "details": { "set": { "status": "all" }, "get": { "slug": 1 } }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "Invalid or expired token"

# ── count agrees with gets (anonymous/author/admin) ─────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "count",
  "details": { "set": { "status": "all" } }
}

HTTP 200
[Asserts]
jsonpath "$['body']" == 2

POST {{serverAddress}}/lesan
token: {{authorToken}}
{
  "service": "main",
  "model": "blogPost",
  "act": "count",
  "details": { "set": { "status": "all" } }
}

HTTP 200
[Asserts]
jsonpath "$['body']" == 3

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "count",
  "details": { "set": { "status": "draft" } }
}

HTTP 200
[Asserts]
jsonpath "$['body']" == 1

# ── setHero RBAC: author refused ────────────────────────────────
POST {{serverAddress}}/lesan
token: {{authorToken}}
{
  "service": "main",
  "model": "blogPost",
  "act": "setHero",
  "details": {
    "set": { "locale": "fa", "blogPostId": "{{hero1Id}}" },
    "get": { "slug": 1, "heroLocales": 1 }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "You can't do this"

# ── setHero (admin) ─────────────────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "setHero",
  "details": {
    "set": { "locale": "fa", "blogPostId": "{{hero1Id}}" },
    "get": { "slug": 1, "heroLocales": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['slug']" == "hero-one"
jsonpath "$['body']['heroLocales']" count == 1
jsonpath "$['body']['heroLocales'][0]" == "fa"

# ── getHero returns the featured post ───────────────────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "getHero",
  "details": {
    "set": { "locale": "fa", "fallback": false },
    "get": { "slug": 1, "title": 1, "heroLocales": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['slug']" == "hero-one"

# another locale unaffected
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "getHero",
  "details": {
    "set": { "locale": "en", "fallback": false },
    "get": { "slug": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']" == null

# ── setHero refuses a draft target ──────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "setHero",
  "details": {
    "set": { "locale": "en", "blogPostId": "{{draftId}}" },
    "get": { "slug": 1 }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "post must be published"

# ── setHero refuses a missing target ────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "setHero",
  "details": {
    "set": { "locale": "en", "blogPostId": "000000000000000000000000" },
    "get": { "slug": 1 }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "post not found"

# ── exclusivity: setting on hero-three removes it from hero-one ──
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "add",
  "details": {
    "set": {
      "slug": "hero-three",
      "selected_language": "en",
      "status": "published",
      "publishedAt": "2026-03-01T00:00:00.000Z",
      "title": { "en": "Hero Three" },
      "body": { "en": "Body three" }
    },
    "get": { "_id": 1, "slug": 1 }
  }
}

HTTP 200
[Captures]
hero3Id: jsonpath "$['body']['_id']"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "setHero",
  "details": {
    "set": { "locale": "fa", "blogPostId": "{{hero3Id}}" },
    "get": { "slug": 1, "heroLocales": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['slug']" == "hero-three"
jsonpath "$['body']['heroLocales']" count == 1
jsonpath "$['body']['heroLocales'][0]" == "fa"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "get",
  "details": {
    "set": { "_id": "{{hero1Id}}" },
    "get": { "_id": 1, "heroLocales": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['heroLocales']" not exists

# second locale on the same post accumulates
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "setHero",
  "details": {
    "set": { "locale": "en", "blogPostId": "{{hero3Id}}" },
    "get": { "slug": 1, "heroLocales": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['heroLocales']" count == 2
jsonpath "$['body']['heroLocales'][0]" == "en"
jsonpath "$['body']['heroLocales'][1]" == "fa"

# ── clear a locale hero ─────────────────────────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "setHero",
  "details": {
    "set": { "locale": "fa" },
    "get": { "slug": 1, "heroLocales": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']" == null

POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "getHero",
  "details": {
    "set": { "locale": "fa", "fallback": false },
    "get": { "slug": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']" == null

# fallback still finds the most recent published post
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "getHero",
  "details": { "set": { "locale": "fa" }, "get": { "slug": 1 } }
}

HTTP 200
[Asserts]
jsonpath "$['body']['slug']" == "hero-three"

# clearing dropped fa from heroLocales, kept en
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "get",
  "details": {
    "set": { "_id": "{{hero3Id}}" },
    "get": { "_id": 1, "heroLocales": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['heroLocales']" count == 1
jsonpath "$['body']['heroLocales'][0]" == "en"

# ── gets / count heroLocale filter ──────────────────────────────
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "gets",
  "details": {
    "set": { "heroLocale": "en", "page": 1, "limit": 50 },
    "get": { "slug": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']" count == 1
jsonpath "$['body'][0]['slug']" == "hero-three"

POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "blogPost",
  "act": "count",
  "details": { "set": { "heroLocale": "en" } }
}

HTTP 200
[Asserts]
jsonpath "$['body']" == 1

# ── donationLink hidden/inactive rows + all filter ──────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "donationLink",
  "act": "add",
  "details": {
    "set": {
      "key": "hidden-link",
      "url": "https://lamahat.ir/hidden",
      "title": { "en": "Hidden" },
      "description": { "en": "Hidden desc" },
      "visible": false,
      "order": 2
    },
    "get": { "_id": 1, "key": 1, "visible": 1, "active": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['visible']" == false
jsonpath "$['body']['active']" == true
[Captures]
hiddenLinkId: jsonpath "$['body']['_id']"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "donationLink",
  "act": "add",
  "details": {
    "set": {
      "key": "inactive-link",
      "url": "https://lamahat.ir/inactive",
      "title": { "en": "Inactive" },
      "description": { "en": "Inactive desc" },
      "active": false,
      "order": 3
    },
    "get": { "_id": 1, "key": 1 }
  }
}

HTTP 200
[Captures]
inactiveLinkId: jsonpath "$['body']['_id']"

# public default excludes hidden/inactive
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "donationLink",
  "act": "gets",
  "details": { "set": { "page": 1, "limit": 10 }, "get": { "key": 1, "order": 1 } }
}

HTTP 200
[Asserts]
jsonpath "$['body']" count == 1
jsonpath "$['body'][0]['key']" == "e2e-link"

# admin all includes every row
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "donationLink",
  "act": "gets",
  "details": {
    "set": { "all": true, "page": 1, "limit": 10 },
    "get": { "key": 1, "visible": 1, "active": 1, "order": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']" count == 3

# anonymous/author cannot request all:true
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "donationLink",
  "act": "gets",
  "details": { "set": { "all": true }, "get": { "key": 1 } }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "You can't do this"

POST {{serverAddress}}/lesan
token: {{authorToken}}
{
  "service": "main",
  "model": "donationLink",
  "act": "gets",
  "details": { "set": { "all": true }, "get": { "key": 1 } }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "You can't do this"

# count agrees with gets defaults and all
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "donationLink",
  "act": "count",
  "details": { "set": {} }
}

HTTP 200
[Asserts]
jsonpath "$['body']" == 1

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "donationLink",
  "act": "count",
  "details": { "set": { "all": true } }
}

HTTP 200
[Asserts]
jsonpath "$['body']" == 3

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "donationLink",
  "act": "count",
  "details": { "set": { "visible": false } }
}

HTTP 200
[Asserts]
jsonpath "$['body']" == 1

# public count ignores explicit hidden filters
POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "donationLink",
  "act": "count",
  "details": { "set": { "visible": false } }
}

HTTP 200
[Asserts]
jsonpath "$['body']" == 1

POST {{serverAddress}}/lesan
{
  "service": "main",
  "model": "donationLink",
  "act": "gets",
  "details": { "set": { "active": false }, "get": { "key": 1 } }
}

HTTP 200
[Asserts]
jsonpath "$['body']" count == 1
jsonpath "$['body'][0]['key']" == "e2e-link"

# ── integrity: duplicate category slug (add + update) ───────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "category",
  "act": "add",
  "details": {
    "set": { "name": { "en": "Guard Cat" } },
    "get": { "_id": 1, "slug": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['slug']" == "guard-cat"
[Captures]
guardCatId: jsonpath "$['body']['_id']"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "category",
  "act": "add",
  "details": {
    "set": { "name": { "en": "Guard Cat" } },
    "get": { "_id": 1 }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "slug already exists"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "category",
  "act": "add",
  "details": {
    "set": { "name": { "en": "Guard Cat Two" } },
    "get": { "_id": 1 }
  }
}

HTTP 200
[Captures]
guardCat2Id: jsonpath "$['body']['_id']"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "category",
  "act": "update",
  "details": {
    "set": { "_id": "{{guardCat2Id}}", "slug": "guard-cat" },
    "get": { "slug": 1 }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "slug already exists"

# ── integrity: duplicate tag slug (add + update) ────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "tag",
  "act": "add",
  "details": {
    "set": { "name": "guard tag" },
    "get": { "_id": 1, "slug": 1 }
  }
}

HTTP 200
[Asserts]
jsonpath "$['body']['slug']" == "guard-tag"
[Captures]
guardTagId: jsonpath "$['body']['_id']"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "tag",
  "act": "add",
  "details": {
    "set": { "name": "guard tag" },
    "get": { "_id": 1 }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "slug already exists"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "tag",
  "act": "add",
  "details": {
    "set": { "name": "guard tag two" },
    "get": { "_id": 1 }
  }
}

HTTP 200
[Captures]
guardTag2Id: jsonpath "$['body']['_id']"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "tag",
  "act": "update",
  "details": {
    "set": { "_id": "{{guardTag2Id}}", "slug": "guard-tag" },
    "get": { "slug": 1 }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "slug already exists"

# ── integrity: duplicate post slug (add + update) ───────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "add",
  "details": {
    "set": {
      "slug": "hero-one",
      "selected_language": "en",
      "title": { "en": "Duplicate" },
      "body": { "en": "Body" }
    },
    "get": { "_id": 1 }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "slug already exists"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "update",
  "details": {
    "set": { "_id": "{{draftId}}", "slug": "hero-one" },
    "get": { "slug": 1 }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "slug already exists"

# ── integrity: selected-language title/body required ────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "add",
  "details": {
    "set": {
      "selected_language": "en",
      "title": { "fa": "فقط" },
      "body": { "en": "Body", "fa": "بدن" }
    },
    "get": { "_id": 1 }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "selected language title is required"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "add",
  "details": {
    "set": {
      "selected_language": "en",
      "title": { "en": "Title" },
      "body": { "fa": "بدن" }
    },
    "get": { "_id": 1 }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "selected language body is required"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "update",
  "details": {
    "set": { "_id": "{{draftId}}", "selected_language": "ar" },
    "get": { "slug": 1 }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "selected language title is required"

# ── integrity: duplicate donationLink key (add + update) ────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "donationLink",
  "act": "add",
  "details": {
    "set": {
      "key": "e2e-link",
      "url": "https://lamahat.ir/duplicate",
      "title": { "en": "Dup" },
      "description": { "en": "Dup" }
    },
    "get": { "_id": 1 }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "key already exists"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "donationLink",
  "act": "update",
  "details": {
    "set": { "_id": "{{hiddenLinkId}}", "key": "e2e-link" },
    "get": { "key": 1 }
  }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "key already exists"

# ── integrity: category/tag in use refusal ──────────────────────
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "add",
  "details": {
    "set": {
      "slug": "guard-post",
      "selected_language": "en",
      "title": { "en": "Guard Post" },
      "body": { "en": "Guard body" },
      "categoryId": "{{guardCatId}}"
    },
    "get": { "_id": 1 }
  }
}

HTTP 200
[Captures]
guardPostId: jsonpath "$['body']['_id']"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "category",
  "act": "remove",
  "details": { "set": { "_id": "{{guardCatId}}" } }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "category is in use"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "add",
  "details": {
    "set": {
      "slug": "guard-tag-post",
      "selected_language": "en",
      "title": { "en": "Guard Tag Post" },
      "body": { "en": "Guard tag body" },
      "tagIds": ["{{guardTagId}}"]
    },
    "get": { "_id": 1 }
  }
}

HTTP 200
[Captures]
guardTagPostId: jsonpath "$['body']['_id']"

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "tag",
  "act": "remove",
  "details": { "set": { "_id": "{{guardTagId}}" } }
}

HTTP 501
[Asserts]
jsonpath "$['body']['message']" == "tag is in use"

# free category/tag delete succeeds after the referencing posts go
POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "remove",
  "details": { "set": { "_id": "{{guardPostId}}" } }
}

HTTP 200
[Asserts]
jsonpath "$.success" == true

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "category",
  "act": "remove",
  "details": { "set": { "_id": "{{guardCatId}}" } }
}

HTTP 200
[Asserts]
jsonpath "$.success" == true

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "blogPost",
  "act": "remove",
  "details": { "set": { "_id": "{{guardTagPostId}}" } }
}

HTTP 200
[Asserts]
jsonpath "$.success" == true

POST {{serverAddress}}/lesan
token: {{token}}
{
  "service": "main",
  "model": "tag",
  "act": "remove",
  "details": { "set": { "_id": "{{guardTagId}}" } }
}

HTTP 200
[Asserts]
jsonpath "$.success" == true
