/**
 * seed.ts — Idempotent bootstrap: a first admin account + sample donation links.
 *
 * Run: `deno task seed`. Importing mod.ts connects Mongo, instantiates models,
 * registers acts and ensures indexes — but does NOT start the server (that is
 * behind `import.meta.main`).
 */
import { donationLink, user } from "./mod.ts";
import { hashPassword, normalizeEmail } from "@lib";

const ADMIN_EMAIL = normalizeEmail(
  Deno.env.get("SEED_ADMIN_EMAIL") || "admin@lamahat.ir",
);
const ADMIN_PASSWORD = Deno.env.get("SEED_ADMIN_PASSWORD") || "password123";

async function seedAdmin(): Promise<void> {
  const existing = await user.findOne({
    filters: { role: "admin" },
    projection: { _id: 1 },
  });
  if (existing) {
    console.log("[seed] admin already present — skipped");
    return;
  }
  const rec = await hashPassword(ADMIN_PASSWORD);
  await user.insertOne({
    doc: {
      email: ADMIN_EMAIL,
      displayName: "Lamahat Admin",
      passwordHash: rec.hash,
      passwordSalt: rec.salt,
      passwordIterations: rec.iterations,
      role: "admin",
      status: "active",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    projection: { _id: 1 },
  });
  console.log(`[seed] admin created: ${ADMIN_EMAIL}`);
}

interface SeedLink {
  key: string;
  url: string;
  provider: string;
  order: number;
  title: { fa: string; en: string; ar: string };
  description: { fa: string; en: string; ar: string };
}

const LINKS: SeedLink[] = [
  {
    key: "github-sponsors",
    url: "https://github.com/sponsors",
    provider: "patreon",
    order: 1,
    title: {
      fa: "حمایت از طریق GitHub",
      en: "Support via GitHub",
      ar: "ادعم عبر GitHub",
    },
    description: {
      fa: "حمایت ماهانه از توسعه متن‌باز",
      en: "Monthly support for open-source development",
      ar: "دعم شهري لتطوير المصدر المفتوح",
    },
  },
  {
    key: "crypto-btc",
    url: "https://lamahat.ir/donate/btc",
    provider: "bitcoin",
    order: 2,
    title: { fa: "بیت‌کوین", en: "Bitcoin", ar: "بيتكوين" },
    description: {
      fa: "مشارکت مالی با ارز دیجیتال",
      en: "Contribute with cryptocurrency",
      ar: "ساهم بالعملة الرقمية",
    },
  },
];

async function seedDonationLinks(): Promise<void> {
  for (const link of LINKS) {
    const existing = await donationLink.findOne({
      filters: { key: link.key },
      projection: { _id: 1 },
    });
    if (existing) continue;
    await donationLink.insertOne({
      doc: {
        ...link,
        visible: true,
        active: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      projection: { _id: 1 },
    });
    console.log(`[seed] donationLink created: ${link.key}`);
  }
}

await seedAdmin();
await seedDonationLinks();
console.log("[seed] complete");

Deno.exit(0);
