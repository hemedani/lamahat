"use server";

import {
  DONATION_LINK_ADMIN_PROJECTION,
  lesanAct,
  type DonationLinkDTO,
  type DonationLinksSet,
  type LocalizedText,
} from "@/lib/api";
import {
  normalizeAmounts,
  normalizeLocalized,
  normalizeOptionalString,
} from "@/lib/admin/normalize";
import {
  errorCode,
  fail,
  ok,
  revalidateAdmin,
  adminToken,
  type ActionResult,
} from "./helpers";

export interface AdminDonationListSet {
  page?: number;
  limit?: number;
  search?: string;
  state?: "all" | "visible" | "hidden" | "active" | "inactive";
}

export interface DonationLinkPage {
  rows: DonationLinkDTO[];
  total: number;
}

export interface DonationLinkInput {
  key: string;
  url: string;
  provider?: string;
  amountOptions?: number[];
  title: LocalizedText;
  description: LocalizedText;
  ctaLabel?: LocalizedText;
  visible?: boolean;
  active?: boolean;
  order?: number;
}

const UNAUTHORIZED = "unauthorized";

async function fetchLinks(token: string, set: DonationLinksSet): Promise<DonationLinkDTO[]> {
  const rows = await lesanAct<DonationLinkDTO[]>(
    "donationLink",
    "gets",
    { set, get: DONATION_LINK_ADMIN_PROJECTION },
    { token, fresh: true },
  );
  return Array.isArray(rows) ? rows : [];
}

async function countLinks(token: string, set: DonationLinksSet): Promise<number> {
  const total = await lesanAct<number>(
    "donationLink",
    "count",
    { set },
    { token, fresh: true },
  );
  return typeof total === "number" ? total : 0;
}

export async function getAdminDonationLinks(
  set: AdminDonationListSet = {},
): Promise<ActionResult<DonationLinkPage>> {
  const token = await adminToken();
  if (!token) return fail(UNAUTHORIZED);

  const page = Math.max(1, Math.trunc(set.page ?? 1));
  const limit = Math.max(1, Math.min(100, Math.trunc(set.limit ?? 20)));
  const search = normalizeOptionalString(set.search);

  try {
    const stateFilter: DonationLinksSet =
      set.state === "visible"
        ? { all: true, visible: true }
        : set.state === "hidden"
          ? { all: true, visible: false }
          : set.state === "active"
            ? { all: true, active: true }
            : set.state === "inactive"
              ? { all: true, active: false }
              : { all: true };

    if (search) {
      const rows = await fetchLinks(token, { ...stateFilter, page: 1, limit: 500 });
      const needle = search.toLowerCase();
      const filtered = rows.filter((row) => {
        const haystack = [row.key, row.url, row.provider, row.title?.fa, row.title?.en]
          .filter((part): part is string => typeof part === "string")
          .join(" ")
          .toLowerCase();
        return haystack.includes(needle);
      });
      const start = (page - 1) * limit;
      return ok({ rows: filtered.slice(start, start + limit), total: filtered.length });
    }

    const [rows, total] = await Promise.all([
      fetchLinks(token, { ...stateFilter, page, limit }),
      countLinks(token, stateFilter),
    ]);
    return ok({ rows, total });
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function getAdminDonationLink(
  id: string,
): Promise<ActionResult<DonationLinkDTO | null>> {
  const token = await adminToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    const row = await lesanAct<DonationLinkDTO | null>(
      "donationLink",
      "get",
      { set: { _id: id }, get: DONATION_LINK_ADMIN_PROJECTION },
      { token, fresh: true },
    );
    return ok(row ?? null);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function addDonationLink(
  input: DonationLinkInput,
): Promise<ActionResult<DonationLinkDTO>> {
  const token = await adminToken();
  if (!token) return fail(UNAUTHORIZED);

  const key = normalizeOptionalString(input.key);
  const url = normalizeOptionalString(input.url);
  const title = normalizeLocalized(input.title);
  const description = normalizeLocalized(input.description);
  if (!key || !url || !title || !description) return fail("generic");

  const provider = normalizeOptionalString(input.provider);
  const ctaLabel = normalizeLocalized(input.ctaLabel);
  const amountOptions = normalizeAmounts(input.amountOptions);

  try {
    const row = await lesanAct<DonationLinkDTO>(
      "donationLink",
      "add",
      {
        set: {
          key,
          url,
          title,
          description,
          ...(provider ? { provider } : {}),
          ...(ctaLabel ? { ctaLabel } : {}),
          ...(amountOptions ? { amountOptions } : {}),
          ...(typeof input.visible === "boolean" ? { visible: input.visible } : {}),
          ...(typeof input.active === "boolean" ? { active: input.active } : {}),
          ...(typeof input.order === "number" ? { order: input.order } : {}),
        },
        get: DONATION_LINK_ADMIN_PROJECTION,
      },
      { token, fresh: true },
    );
    revalidateAdmin();
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function updateDonationLink(
  id: string,
  input: Partial<DonationLinkInput>,
): Promise<ActionResult<DonationLinkDTO>> {
  const token = await adminToken();
  if (!token) return fail(UNAUTHORIZED);

  const set: Record<string, unknown> = { _id: id };
  const key = normalizeOptionalString(input.key);
  const url = normalizeOptionalString(input.url);
  const title = normalizeLocalized(input.title);
  const description = normalizeLocalized(input.description);
  const provider = normalizeOptionalString(input.provider);
  const ctaLabel = normalizeLocalized(input.ctaLabel);
  const amountOptions = normalizeAmounts(input.amountOptions);
  if (key) set.key = key;
  if (url) set.url = url;
  if (title) set.title = title;
  if (description) set.description = description;
  if (provider) set.provider = provider;
  if (ctaLabel) set.ctaLabel = ctaLabel;
  if (amountOptions) set.amountOptions = amountOptions;
  if (typeof input.visible === "boolean") set.visible = input.visible;
  if (typeof input.active === "boolean") set.active = input.active;
  if (typeof input.order === "number") set.order = input.order;

  try {
    const row = await lesanAct<DonationLinkDTO>(
      "donationLink",
      "update",
      { set, get: DONATION_LINK_ADMIN_PROJECTION },
      { token, fresh: true },
    );
    revalidateAdmin();
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function removeDonationLink(id: string): Promise<ActionResult<unknown>> {
  const token = await adminToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    const row = await lesanAct<unknown>(
      "donationLink",
      "remove",
      { set: { _id: id } },
      { token, fresh: true },
    );
    revalidateAdmin();
    return ok(row);
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}

export async function countAdminDonationLinks(): Promise<ActionResult<number>> {
  const token = await adminToken();
  if (!token) return fail(UNAUTHORIZED);

  try {
    return ok(await countLinks(token, { all: true }));
  } catch (error: unknown) {
    return fail(errorCode(error));
  }
}
