import type { BlogPostDTO, DonationLinkDTO } from "@/lib/api";

function dedupeById<T extends { _id?: string }>(groups: ReadonlyArray<readonly T[]>): T[] {
  const byId = new Map<string, T>();
  for (const group of groups) {
    for (const row of group) {
      if (!row) continue;
      const key = row._id ?? `__noid:${byId.size}`;
      byId.set(key, row);
    }
  }
  return [...byId.values()];
}

function timestamp(post: BlogPostDTO): number {
  const raw = post.updatedAt ?? post.publishedAt ?? post.createdAt;
  if (!raw) return 0;
  const time = Date.parse(raw);
  return Number.isNaN(time) ? 0 : time;
}

/** Merge status-split post queries into one newest-first list, deduped by `_id`. */
export function mergePosts(groups: ReadonlyArray<readonly BlogPostDTO[]>): BlogPostDTO[] {
  return dedupeById(groups).sort((a, b) => {
    const delta = timestamp(b) - timestamp(a);
    if (delta !== 0) return delta;
    return (b._id ?? "").localeCompare(a._id ?? "");
  });
}

/** Merge visibility/active combinations into one list ordered like the public page. */
export function mergeDonationLinks(
  groups: ReadonlyArray<readonly DonationLinkDTO[]>,
): DonationLinkDTO[] {
  return dedupeById(groups).sort((a, b) => {
    const delta = (a.order ?? 0) - (b.order ?? 0);
    if (delta !== 0) return delta;
    return (a.key ?? "").localeCompare(b.key ?? "");
  });
}

export function paginate<T>(rows: readonly T[], page: number, limit: number): T[] {
  const safePage = Math.max(1, Math.trunc(page));
  const safeLimit = Math.max(1, Math.trunc(limit));
  const start = (safePage - 1) * safeLimit;
  return rows.slice(start, start + safeLimit);
}
