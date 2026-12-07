/**
 * mod.ts — Lesan application bootstrap for Lamahat.
 *
 * Creates the core App, registers models (ODM) and acts, then starts the server.
 * Scaffold only: wiring is real, business logic is stubbed.
 */
import { Lesan } from "./deps.ts";
import { registerModels, selectStruct } from "./models/mod.ts";
import { registerActs } from "./src/mod.ts";

// Shared core app instance imported by models & acts via "../mod.ts".
export const coreApp = new Lesan({
  appName: Deno.env.get("LESAN_APP_NAME") ?? "lamahat",
  mongo: {
    uri: Deno.env.get("MONGO_URI") ?? "mongodb://localhost:27017",
    dbName: Deno.env.get("MONGO_DB") ?? "lamahat",
  },
  server: {
    port: Number(Deno.env.get("LESAN_PORT") ?? 1410),
    host: Deno.env.get("LESAN_HOST") ?? "0.0.0.0",
  },
});

// Re-export so models/acts can `import { selectStruct } from "../mod.ts"`.
export { selectStruct };

/** Register every model then every act, and boot the server. */
export async function main(): Promise<void> {
  registerModels(coreApp);
  registerActs();
  await coreApp.start();
  console.log(`[lamahat] backend listening on :${Deno.env.get("LESAN_PORT") ?? 1410}`);
}

if (import.meta.main) {
  await main();
}
