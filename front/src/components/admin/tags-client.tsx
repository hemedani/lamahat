"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import {
  Button,
  ConfirmDialog,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  EmptyState,
  Field,
  Input,
  TBody,
  TD,
  TH,
  THead,
  TR,
  TableWrap,
  useToast,
} from "@/components/ui/admin";
import { PenIcon, TrashIcon } from "@/components/ui/icons";
import type { BackendTagDTO } from "@/lib/api";
import { addTag, removeTag, updateTag } from "@/lib/admin/actions/tag";

interface Draft {
  name: string;
  slug: string;
  color: string;
  icon: string;
}

const EMPTY: Draft = { name: "", slug: "", color: "", icon: "" };

export function TagsClient({ rows }: { rows: BackendTagDTO[] }) {
  const t = useTranslations("admin.tags");
  const tCommon = useTranslations("admin.common");
  const tErrors = useTranslations("admin.errors");
  const router = useRouter();
  const { toast } = useToast();
  const [pending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<BackendTagDTO | null>(null);
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [deleting, setDeleting] = useState<BackendTagDTO | null>(null);

  const errorText = (code: string) => {
    const key = code as Parameters<typeof tErrors>[0];
    return tErrors.has(key) ? tErrors(key) : tErrors("generic");
  };

  const openCreate = () => {
    setEditing(null);
    setDraft(EMPTY);
    setOpen(true);
  };
  const openEdit = (row: BackendTagDTO) => {
    setEditing(row);
    setDraft({ name: row.name ?? "", slug: row.slug ?? "", color: row.color ?? "", icon: row.icon ?? "" });
    setOpen(true);
  };

  const save = () => {
    if (!draft.name.trim()) {
      toast({ title: errorText("generic"), variant: "error" });
      return;
    }
    startTransition(async () => {
      const result = editing
        ? await updateTag(editing._id ?? "", draft)
        : await addTag(draft);
      if (!result.success) {
        toast({ title: errorText(result.body.message), variant: "error" });
        return;
      }
      toast({ title: tCommon("created"), variant: "success" });
      setOpen(false);
      router.refresh();
    });
  };

  const confirmDelete = () => {
    if (!deleting?._id) return;
    startTransition(async () => {
      const result = await removeTag(deleting._id!);
      if (!result.success) {
        toast({ title: errorText(result.body.message), variant: "error" });
        return;
      }
      toast({ title: tCommon("deleted"), variant: "success" });
      setDeleting(null);
      router.refresh();
    });
  };

  const set = (key: keyof Draft, value: string) => setDraft((current) => ({ ...current, [key]: value }));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <Button size="sm" onClick={openCreate}>
          {t("new")}
        </Button>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title={t("empty")}
          action={
            <Button size="sm" onClick={openCreate}>
              {t("new")}
            </Button>
          }
        />
      ) : (
        <TableWrap>
          <table className="admin-table">
            <THead>
              <TR>
                <TH>{tCommon("name")}</TH>
                <TH>{tCommon("slug")}</TH>
                <TH>{tCommon("color")}</TH>
                <TH>{tCommon("icon")}</TH>
                <TH className="text-end">{tCommon("actions")}</TH>
              </TR>
            </THead>
            <TBody>
              {rows.map((row) => (
                <TR key={row._id ?? row.slug}>
                  <TD className="font-medium text-ink">{row.name ?? "—"}</TD>
                  <TD className="text-muted">{row.slug ?? "—"}</TD>
                  <TD>
                    <span className="inline-flex items-center gap-2 text-muted">
                      <span
                        className="h-3 w-3 rounded-full border border-line"
                        style={{ backgroundColor: row.color || "transparent" }}
                      />
                      {row.color ?? "—"}
                    </span>
                  </TD>
                  <TD className="text-muted">{row.icon ?? "—"}</TD>
                  <TD>
                    <div className="flex justify-end gap-1">
                      <Button size="icon" variant="ghost" aria-label={tCommon("edit")} onClick={() => openEdit(row)}>
                        <PenIcon size={16} />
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
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent closeLabel={tCommon("close")}>
          <DialogHeader>
            <DialogTitle>{editing ? t("edit") : t("new")}</DialogTitle>
            <DialogDescription>{t("description")}</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <Field label={tCommon("name")} htmlFor="tag-name" hint={t("nameHint")}>
              <Input id="tag-name" value={draft.name} onChange={(event) => set("name", event.target.value)} />
            </Field>
            <Field label={tCommon("slug")} htmlFor="tag-slug" hint={t("slugHint")}>
              <Input id="tag-slug" dir="ltr" value={draft.slug} onChange={(event) => set("slug", event.target.value)} />
            </Field>
            <Field label={tCommon("color")} htmlFor="tag-color" hint={t("colorHint")}>
              <div className="flex items-center gap-2">
                <Input id="tag-color" dir="ltr" value={draft.color} onChange={(event) => set("color", event.target.value)} />
                <span
                  className="h-9 w-9 shrink-0 rounded-full border border-line"
                  style={{ backgroundColor: draft.color || "transparent" }}
                />
              </div>
            </Field>
            <Field label={tCommon("icon")} htmlFor="tag-icon" hint={t("iconHint")}>
              <Input id="tag-icon" dir="ltr" value={draft.icon} onChange={(event) => set("icon", event.target.value)} />
            </Field>
          </div>
          <DialogFooter>
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)} disabled={pending}>
              {tCommon("cancel")}
            </Button>
            <Button size="sm" loading={pending} onClick={save}>
              {pending ? tCommon("saving") : tCommon("save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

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
