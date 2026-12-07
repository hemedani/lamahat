/**
 * src/_crudStub.ts — Reusable CRUD act stub factory.
 *
 * Scaffolding only: registers the seven standard Lesan acts for a schema with
 * placeholder fn/validator bodies. Note the deliberate split:
 *   - `update`          → pure field updates ONLY
 *   - `updateRelations` → relation (category/tags) updates ONLY
 * Replace each stub body with real logic during Phase 1 (see docs/plans).
 */
import { coreApp } from "../mod.ts";
import { object, optional, objectIdValidation, type ActFn } from "../deps.ts";
import { grantAccess, activeRoleMixin, setTokens, setUser } from "../utils/mod.ts";

interface CrudOptions {
  /** Roles allowed to mutate (add/update/remove). Reads stay public-ish. */
  writeRoles: string[];
  /** When true, register an `updateRelations` act (schemas that own relations). */
  withRelations?: boolean;
}

const noopFn: ActFn = async () => ({ stub: true });

const baseValidator = () =>
  object({
    set: object({ ...activeRoleMixin, _id: optional(objectIdValidation) }),
    get: object({ type: "object" }),
  });

export function registerCrudStub(schema: string, opts: CrudOptions): void {
  const writePre = [setTokens, setUser, grantAccess([{ roles: opts.writeRoles }])];
  const readPre = [setTokens, setUser];

  const acts: Array<{ name: string; pre: ActFn[]; runType?: string }> = [
    { name: "add", pre: writePre, runType: "create" },
    { name: "get", pre: readPre },
    { name: "gets", pre: readPre },
    { name: "update", pre: writePre },
    { name: "remove", pre: writePre },
    { name: "count", pre: readPre },
  ];
  if (opts.withRelations) {
    // Insert updateRelations right after update to keep the pure/relation split visible.
    acts.splice(4, 0, { name: "updateRelations", pre: writePre });
  }

  for (const act of acts) {
    coreApp.acts.setAct({
      schema,
      fn: noopFn,
      actName: act.name,
      preAct: act.pre,
      validator: baseValidator(),
      ...(act.runType ? { validationRunType: act.runType } : {}),
    });
  }
}
