"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Select, SelectItem } from "@/components/ui/admin";
import type { BackendCategoryDTO, BackendTagDTO } from "@/lib/api";
import { localizedValue } from "@/lib/admin/format";
import type { Locale } from "@/i18n/routing";

const NONE = "__none";

export function PostFilters({
  status,
  search,
  categoryId,
  tagId,
  categories,
  tags,
}: {
  status: string;
  search?: string;
  categoryId?: string;
  tagId?: string;
  categories: BackendCategoryDTO[];
  tags: BackendTagDTO[];
}) {
  const t = useTranslations("admin.common");
  const locale = useLocale() as Locale;
  const router = useRouter();

  const update = (key: "category" | "tag", value: string) => {
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    if (status !== "all") params.set("status", status);
    if (key === "category" && value !== NONE) params.set("category", value);
    if (key === "tag" && value !== NONE) params.set("tag", value);
    if (key === "category" && tagId) params.set("tag", tagId);
    if (key === "tag" && categoryId) params.set("category", categoryId);
    const suffix = params.toString();
    router.push(suffix ? `/admin/posts?${suffix}` : "/admin/posts");
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Select
        value={categoryId ?? NONE}
        onValueChange={(value) => update("category", value)}
        aria-label={t("category")}
      >
        <SelectItem value={NONE}>{t("all")}</SelectItem>
        {categories.flatMap((category) =>
          category._id ? (
            <SelectItem key={category._id} value={category._id}>
              {localizedValue(category.name, locale) || category.slug || category._id}
            </SelectItem>
          ) : [],
        )}
      </Select>
      <Select value={tagId ?? NONE} onValueChange={(value) => update("tag", value)} aria-label={t("tags")}>
        <SelectItem value={NONE}>{t("all")}</SelectItem>
        {tags.flatMap((tag) =>
          tag._id ? (
            <SelectItem key={tag._id} value={tag._id}>
              {tag.name ?? tag.slug ?? tag._id}
            </SelectItem>
          ) : [],
        )}
      </Select>
    </div>
  );
}
