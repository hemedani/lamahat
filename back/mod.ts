/**
 * mod.ts — Lesan application entry point for Lamahat.
 *
 * Boot sequence: create coreApp → connect Mongo → setDb → instantiate every
 * model (dependency order) → ensureIndexes → register acts → runServer.
 *
 * `runServer` sits behind `import.meta.main` so importing this module from a
 * model or act never boots a second server. Models and acts import the
 * instantiated models / `coreApp` from here — this is the single wiring point.
 */
import { lesan, MongoClient } from "./deps.ts";
import { blogPosts, categories, donationLinks, tags, users } from "@model";
import { functionsSetup } from "./src/mod.ts";
import { ensureIndexes } from "./utils/ensureIndexes.ts";

const MONGO_URI = Deno.env.get("MONGO_URI") || "mongodb://127.0.0.1:27017/";
const DB_NAME = Deno.env.get("DB_NAME") || Deno.env.get("MONGO_DB") ||
  "lamahat";
const APP_PORT = Number(
  Deno.env.get("LESAN_PORT") || Deno.env.get("APP_PORT") || 1410,
);
const ENV = Deno.env.get("ENV") || "development";

export const coreApp = lesan();

const client = await new MongoClient(MONGO_URI, { ignoreUndefined: true })
  .connect();
const db = client.db(DB_NAME);
coreApp.odm.setDb(db);

// Instantiate EVERY model once, in dependency order (targets before owners).
export const user = users();
export const category = categories();
export const tag = tags();
export const blogPost = blogPosts();
export const donationLink = donationLinks();

// Compound / text indexes Lesan's single `createIndex` option cannot express.
await ensureIndexes(db);

export const { setAct } = coreApp.acts;
export const { selectStruct } = coreApp.schemas;

// Register every domain's acts.
functionsSetup();

if (import.meta.main) {
  coreApp.runServer({
    port: APP_PORT,
    typeGeneration: true,
    playground: ENV === "development",
    staticPath: ["/uploads"],
    cors: [Deno.env.get("FRONTEND_ORIGIN") || "http://localhost:3000"],
  });
}
