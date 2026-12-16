"use client";

import { useState, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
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
  Textarea,
  useToast,
} from "@/components/ui/admin";
import { PenIcon, TrashIcon } from "@/components/ui/icons";
import type { BackendCategoryDTO, LocalizedText } from "@/lib/api";
import { addCategory, removeCategory, updateCategory } from "@/lib/admin/actions/category";
import { localizedValue } from "@/lib/admin/format";
import type { Locale } from "@/i18n/routing";

interface Draft {
  fa: string;
  en: string;
  ar: string;
  slug: string;
  description: { fa: string; en: string; ar: string };
}

const EMPTY: Draft = { fa: "", en: "", ar: "", slug: "", description: { fa: "", en: "", ar: "" } };

function draftFrom(row: BackendCategoryDTO | null): Draft {
  if (!row) return EMPTY;
  return {
    fa: row.name?.fa ?? "",
    en: row.name?.en ?? "",
    ar: row.name?.ar ?? "",
    slug: row.slug ?? "",
    description: {
      fa: row.description?.fa ?? "",
      en: row.description?.en ?? "",
      ar: row.description?.ar ?? "",
    },
  };
}

function localized(draft: { fa: string; en: string; ar: string }): LocalizedText {
  return { fa: draft.fa, en: draft.en, ar: draft.ar };
}

export function CategoriesClient({ rows }: { rows: BackendCategoryDTO[] }) {
  const t = useTranslations("admin.categories");
  const tCommon = useTranslations("admin.common");
  const tErrors = useTranslations("admin.errors");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const { toast } = useToast();
  const [pending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<BackendCategoryDTO | null>(null);
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [deleting, setDeleting] = useState<BackendCategoryDTO | null>(null);

  const errorText = (code: string) => {
    const key = code as Parameters<typeof tErrors>[0];
    return tErrors.has(key) ? tErrors(key) : tErrors("generic");
  };

  const openCreate = () => {
    setEditing(null);
    setDraft(EMPTY);
    setOpen(true);
  };
  const openEdit = (row: BackendCategoryDTO) => {
    setEditing(row);
    setDraft(draftFrom(row));
    setOpen(true);
  };

  const save = () => {
    const name = localized(draft);
    if (!name.fa && !name.en && !name.ar) {
      toast({ title: errorText("generic"), variant: "error" });
      return;
    }
    startTransition(async () => {
      const payload = {
        name,
        description: localized(draft.description),
        slug: draft.slug,
      };
      const result = editing
        ? await updateCategory(editing._id ?? "", payload)
        : await addCategory(payload);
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
      const result = await removeCategory(deleting._id!);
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
  const setDescription = (key: Locale, value: string) =>
    setDraft((current) => ({ ...current, description: { ...current.description, [key]: value } }));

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
                <TH>{tCommon("description")}</TH>
                <TH className="text-end">{tCommon("actions")}</TH>
              </TR>
            </THead>
            <TBody>
              {rows.map((row) => (
                <TR key={row._id ?? row.slug}>
                  <TD className="font-medium text-ink">{localizedValue(row.name, locale) || "—"}</TD>
                  <TD className="text-muted">{row.slug ?? "—"}</TD>
                  <TD className="max-w-xs truncate text-muted">{localizedValue(row.description, locale) || "—"}</TD>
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
            {(["fa", "en", "ar"] as const).map((item) => (
              <Field key={item} label={`${tCommon("name")} · ${item.toUpperCase()}`} htmlFor={`category-name-${item}`}>
                <Input
                  id={`category-name-${item}`}
                  dir={item === "en" ? "ltr" : "rtl"}
                  value={draft[item]}
                  onChange={(event) => set(item, event.target.value)}
                />
              </Field>
            ))}
            <Field label={tCommon("slug")} htmlFor="category-slug" hint={t("slugHint")}>
              <Input
                id="category-slug"
                dir="ltr"
                value={draft.slug}
                onChange={(event) => set("slug", event.target.value)}
              />
            </Field>
            {(["fa", "en", "ar"] as const).map((item) => (
              <Field
                key={item}
                label={`${tCommon("description")} · ${item.toUpperCase()}`}
                htmlFor={`category-description-${item}`}
              >
                <Textarea
                  id={`category-description-${item}`}
                  dir={item === "en" ? "ltr" : "rtl"}
                  value={draft.description[item]}
                  onChange={(event) => setDescription(item, event.target.value)}
                />
              </Field>
            ))}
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
