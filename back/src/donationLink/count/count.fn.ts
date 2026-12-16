import type { ActFn } from "lesan";
import { coreApp, donationLink } from "../../../mod.ts";
import { isActiveAdmin, type MyContext } from "@lib";
import { donationLinkFilter } from "../gets/gets.fn.ts";

export const countFn: ActFn = async (body) => {
  const { set: { visible, active, all } } = body.details;
  const ctx = coreApp.contextFns.getContextModel() as MyContext;
  const filter = donationLinkFilter(
    { visible, active, all },
    isActiveAdmin(ctx.user),
  );
  return await donationLink.countDocument({ filter });
};
