"use client";

import { useState, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import {
  Badge,
  Button,
  ConfirmDialog,
  EmptyState,
  TBody,
  TD,
  TH,
  THead,
  TR,
  TableWrap,
  useToast,
} from "@/components/ui/admin";
import { EyeIcon, PenIcon, TrashIcon } from "@/components/ui/icons";
import type { BlogPostDTO } from "@/lib/api";
import { publishPost, removePost, unpublishPost } from "@/lib/admin/actions/blogPost";
import { formatDate, localizedValue } from "@/lib/admin/format";
import type { Locale } from "@/i18n/routing";

export function PostsClient({ rows }: { rows: BlogPostDTO[] }) {
  const t = useTranslations("admin.posts");
  const tCommon = useTranslations("admin.common");
  const tErrors = useTranslations("admin.errors");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const { toast } = useToast();
  const [pending, startTransition] = useTransition();
  const [deleting, setDeleting] = useState<BlogPostDTO | null>(null);

  const errorText = (code: string) => {
    const key = code as Parameters<typeof tErrors>[0];
    return tErrors.has(key) ? tErrors(key) : tErrors("generic");
  };

  const toggle = (row: BlogPostDTO) => {
    if (!row._id) return;
    startTransition(async () => {
      const result = row.status === "published" ? await unpublishPost(row._id!) : await publishPost(row._id!);
      if (!result.success) {
        toast({ title: errorText(result.body.message), variant: "error" });
        return;
      }
      toast({ title: tCommon("created"), variant: "success" });
      router.refresh();
    });
  };

  const confirmDelete = () => {
    if (!deleting?._id) return;
    startTransition(async () => {
      const result = await removePost(deleting._id!);
      if (!result.success) {
        toast({ title: errorText(result.body.message), variant: "error" });
        return;
      }
      toast({ title: tCommon("deleted"), variant: "success" });
      setDeleting(null);
      router.refresh();
    });
  };

  if (rows.length === 0) return <EmptyState title={t("empty")} />;

  return (
    <div className="flex flex-col gap-4">
      <TableWrap>
        <table className="admin-table">
          <THead>
            <TR>
              <TH>{tCommon("title")}</TH>
              <TH>{tCommon("status")}</TH>
              <TH>{tCommon("language")}</TH>
              <TH>{tCommon("category")}</TH>
              <TH>{t("hero")}</TH>
              <TH>{tCommon("updatedAt")}</TH>
              <TH className="text-end">{tCommon("actions")}</TH>
            </TR>
          </THead>
          <TBody>
            {rows.map((row) => (
              <TR key={row._id ?? row.slug}>
                <TD className="max-w-xs">
                  <p className="truncate font-medium text-ink">{localizedValue(row.title, locale) || "—"}</p>
                  <p className="truncate text-xs text-muted">{row.slug ?? "—"}</p>
                </TD>
                <TD>
                  <Badge variant={row.status === "published" ? "success" : "outline"}>
                    {row.status === "published" ? t("published") : t("draft")}
                  </Badge>
                </TD>
                <TD className="text-muted">{row.selected_language?.toUpperCase() ?? "—"}</TD>
                <TD className="text-muted">{row.category ? localizedValue(row.category.name, locale) : "—"}</TD>
                <TD className="whitespace-nowrap text-muted">
                  {row.heroLocales?.length ? row.heroLocales.join(", ").toUpperCase() : "—"}
                </TD>
                <TD className="whitespace-nowrap text-muted">{formatDate(row.updatedAt, locale)}</TD>
                <TD>
                  <div className="flex justify-end gap-1">
                    {row._id ? (
                      <Button asChild size="icon" variant="ghost" aria-label={t("preview")}>
                        <Link href={`/admin/posts/${row._id}/preview`} target="_blank">
                          <EyeIcon size={16} />
                        </Link>
                      </Button>
                    ) : null}
                    <Button asChild size="icon" variant="ghost" aria-label={tCommon("edit")}>
                      <Link href={`/admin/posts/${row._id ?? ""}`}>
                        <PenIcon size={16} />
                      </Link>
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => toggle(row)} disabled={pending}>
                      {row.status === "published" ? t("unpublish") : t("publish")}
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      aria-label={tCommon("delete")}
                      className="text-rose"
                      onClick={() => setDeleting(row)}
                    >
                      <TrashIcon size={16} />
                    </Button>
                  </div>
                </TD>
              </TR>
            ))}
          </TBody>
        </table>
      </TableWrap>

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(value) => (value ? undefined : setDeleting(null))}
        title={tCommon("confirmDeleteTitle")}
        description={tCommon("confirmDeleteDescription")}
        confirmLabel={tCommon("confirmDelete")}
        cancelLabel={tCommon("cancel")}
        closeLabel={tCommon("close")}
        danger
        loading={pending}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
