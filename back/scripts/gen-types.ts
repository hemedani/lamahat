/**
 * scripts/gen-types.ts — Emit `declarations/` (ReqType + lesanApi) for the
 * frontend without booting the HTTP server.
 *
 * `deno task bc-dev` regenerates these on every start via `typeGeneration: true`;
 * this is the standalone equivalent for CI / one-off refresh.
 *
 * Run: `deno task gen-types`
 */
import { coreApp } from "../mod.ts";

await coreApp.generateSchemTypes();
console.log("[gen-types] declarations regenerated");

Deno.exit(0);
