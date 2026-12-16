import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export interface PaginationProps {
  basePath: string;
  page: number;
  limit: number;
  total: number;
  query?: Record<string, string | undefined>;
  labels: { previous: string; next: string; page: string; of: string };
}

function hrefFor(basePath: string, query: Record<string, string | undefined>, page: number): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value) params.set(key, value);
  }
  if (page > 1) params.set("page", String(page));
  const search = params.toString();
  return search ? `${basePath}?${search}` : basePath;
}

export function Pagination({ basePath, page, limit, total, query = {}, labels }: PaginationProps) {
  const pages = Math.max(1, Math.ceil(total / limit));
  if (pages <= 1) return null;
  const previous = page > 1 ? hrefFor(basePath, query, page - 1) : null;
  const next = page < pages ? hrefFor(basePath, query, page + 1) : null;

  return (
    <nav className="flex items-center justify-between gap-3 text-xs text-muted" aria-label="Pagination">
      <span>
        {labels.page} {page} {labels.of} {pages}
      </span>
      <div className="flex items-center gap-2">
        <Link
          href={previous ?? hrefFor(basePath, query, page)}
          aria-disabled={!previous}
          className={cn(
            "rounded-full border border-line px-3 py-1.5 font-medium transition-colors",
            previous ? "hover:border-line-strong hover:text-ink" : "pointer-events-none opacity-40",
          )}
        >
          {labels.previous}
        </Link>
        <Link
          href={next ?? hrefFor(basePath, query, page)}
          aria-disabled={!next}
          className={cn(
            "rounded-full border border-line px-3 py-1.5 font-medium transition-colors",
            next ? "hover:border-line-strong hover:text-ink" : "pointer-events-none opacity-40",
          )}
        >
          {labels.next}
        </Link>
      </div>
    </nav>
  );
}
