"use client";

import { useState, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import {
  Badge,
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
  Switch,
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
import type { BackendLocale, DonationLinkDTO, LocalizedText } from "@/lib/api";
import {
  addDonationLink,
  removeDonationLink,
  updateDonationLink,
} from "@/lib/admin/actions/donationLink";
import { localizedValue } from "@/lib/admin/format";
import type { Locale } from "@/i18n/routing";

const LOCALES: BackendLocale[] = ["fa", "en", "ar"];

interface Draft {
  key: string;
  url: string;
  provider: string;
  amounts: string;
  titles: Record<BackendLocale, string>;
  descriptions: Record<BackendLocale, string>;
  ctas: Record<BackendLocale, string>;
  visible: boolean;
  active: boolean;
  order: string;
}

function emptyDraft(): Draft {
  return {
    key: "",
    url: "",
    provider: "",
    amounts: "",
    titles: { fa: "", en: "", ar: "" },
    descriptions: { fa: "", en: "", ar: "" },
    ctas: { fa: "", en: "", ar: "" },
    visible: true,
    active: true,
    order: "0",
  };
}

function draftFrom(row: DonationLinkDTO): Draft {
  const pick = (value: LocalizedText | undefined, item: BackendLocale) => value?.[item] ?? "";
  return {
    key: row.key,
    url: row.url,
    provider: row.provider ?? "",
    amounts: (row.amountOptions ?? []).join(", "),
    titles: { fa: pick(row.title, "fa"), en: pick(row.title, "en"), ar: pick(row.title, "ar") },
    descriptions: {
      fa: pick(row.description, "fa"),
      en: pick(row.description, "en"),
      ar: pick(row.description, "ar"),
    },
    ctas: { fa: pick(row.ctaLabel, "fa"), en: pick(row.ctaLabel, "en"), ar: pick(row.ctaLabel, "ar") },
    visible: row.visible ?? true,
    active: row.active ?? true,
    order: String(row.order ?? 0),
  };
}

function parseAmounts(value: string): number[] {
  return value
    .split(/[,،]/)
    .map((part) => Number(part.trim()))
    .filter((amount) => Number.isFinite(amount) && amount >= 0);
}

export function DonationsClient({ rows }: { rows: DonationLinkDTO[] }) {
  const t = useTranslations("admin.donations");
  const tCommon = useTranslations("admin.common");
  const tErrors = useTranslations("admin.errors");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const { toast } = useToast();
  const [pending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<DonationLinkDTO | null>(null);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [deleting, setDeleting] = useState<DonationLinkDTO | null>(null);

  const errorText = (code: string) => {
    const key = code as Parameters<typeof tErrors>[0];
    return tErrors.has(key) ? tErrors(key) : tErrors("generic");
  };

  const openCreate = () => {
    setEditing(null);
    setDraft(emptyDraft());
    setOpen(true);
  };
  const openEdit = (row: DonationLinkDTO) => {
    setEditing(row);
    setDraft(draftFrom(row));
    setOpen(true);
  };

  const save = () => {
    const title = draft.titles;
    const description = draft.descriptions;
    if (!draft.key.trim() || !draft.url.trim() || !Object.values(title).some(Boolean) || !Object.values(description).some(Boolean)) {
      toast({ title: errorText("generic"), variant: "error" });
      return;
    }
    const payload = {
      key: draft.key,
      url: draft.url,
      provider: draft.provider,
      amountOptions: parseAmounts(draft.amounts),
      title,
      description,
      ctaLabel: draft.ctas,
      visible: draft.visible,
      active: draft.active,
      order: Number(draft.order) || 0,
    };
    startTransition(async () => {
      const result = editing
        ? await updateDonationLink(editing._id ?? "", payload)
        : await addDonationLink(payload);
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
      const result = await removeDonationLink(deleting._id!);
      if (!result.success) {
        toast({ title: errorText(result.body.message), variant: "error" });
        return;
      }
      toast({ title: tCommon("deleted"), variant: "success" });
      setDeleting(null);
      router.refresh();
    });
  };

  const setBag = (field: "titles" | "descriptions" | "ctas", item: BackendLocale, value: string) =>
    setDraft((current) => ({ ...current, [field]: { ...current[field], [item]: value } }));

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
                <TH>{tCommon("key")}</TH>
                <TH>{tCommon("provider")}</TH>
                <TH>{tCommon("title")}</TH>
                <TH>{tCommon("url")}</TH>
                <TH>{tCommon("status")}</TH>
                <TH>{tCommon("order")}</TH>
                <TH className="text-end">{tCommon("actions")}</TH>
              </TR>
            </THead>
            <TBody>
              {rows.map((row) => (
                <TR key={row._id ?? row.key}>
                  <TD className="font-medium text-ink">{row.key}</TD>
                  <TD className="text-muted">{row.provider ?? "—"}</TD>
                  <TD className="max-w-xs truncate text-muted">{localizedValue(row.title, locale) || "—"}</TD>
                  <TD className="max-w-[14rem] truncate text-muted" dir="ltr">
                    {row.url}
                  </TD>
                  <TD>
                    <div className="flex flex-wrap gap-1">
                      <Badge variant={row.visible ? "success" : "outline"}>{tCommon("visible")}</Badge>
                      <Badge variant={row.active ? "info" : "outline"}>{tCommon("active")}</Badge>
                    </div>
                  </TD>
                  <TD className="text-muted">{row.order ?? 0}</TD>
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
        <DialogContent closeLabel={tCommon("close")} className="max-h-[88vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? t("edit") : t("new")}</DialogTitle>
            <DialogDescription>{t("description")}</DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={tCommon("key")} htmlFor="donation-key">
                <Input
                  id="donation-key"
                  dir="ltr"
                  value={draft.key}
                  onChange={(event) => setDraft((current) => ({ ...current, key: event.target.value }))}
                />
              </Field>
              <Field label={tCommon("provider")} htmlFor="donation-provider">
                <Input
                  id="donation-provider"
                  dir="ltr"
                  value={draft.provider}
                  onChange={(event) => setDraft((current) => ({ ...current, provider: event.target.value }))}
                />
              </Field>
            </div>

            <Field label={tCommon("url")} htmlFor="donation-url">
              <Input
                id="donation-url"
                dir="ltr"
                value={draft.url}
                onChange={(event) => setDraft((current) => ({ ...current, url: event.target.value }))}
              />
            </Field>

            <Field label={tCommon("amountOptions")} htmlFor="donation-amounts" hint={t("amountsHint")}>
              <Input
                id="donation-amounts"
                dir="ltr"
                value={draft.amounts}
                onChange={(event) => setDraft((current) => ({ ...current, amounts: event.target.value }))}
              />
            </Field>

            {LOCALES.map((item) => (
              <div key={item} className="grid gap-3 rounded-xl border border-line p-3">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{item.toUpperCase()}</p>
                <Field label={tCommon("title")} htmlFor={`donation-title-${item}`}>
                  <Input
                    id={`donation-title-${item}`}
                    dir={item === "en" ? "ltr" : "rtl"}
                    value={draft.titles[item]}
                    onChange={(event) => setBag("titles", item, event.target.value)}
                  />
                </Field>
                <Field label={tCommon("description")} htmlFor={`donation-description-${item}`}>
                  <Textarea
                    id={`donation-description-${item}`}
                    dir={item === "en" ? "ltr" : "rtl"}
                    className="min-h-20"
                    value={draft.descriptions[item]}
                    onChange={(event) => setBag("descriptions", item, event.target.value)}
                  />
                </Field>
                <Field label={t("ctaLabel")} htmlFor={`donation-cta-${item}`}>
                  <Input
                    id={`donation-cta-${item}`}
                    dir={item === "en" ? "ltr" : "rtl"}
                    value={draft.ctas[item]}
                    onChange={(event) => setBag("ctas", item, event.target.value)}
                  />
                </Field>
              </div>
            ))}

            <div className="grid gap-4 sm:grid-cols-3">
              <Field label={tCommon("order")} htmlFor="donation-order" hint={t("orderHint")}>
                <Input
                  id="donation-order"
                  type="number"
                  dir="ltr"
                  value={draft.order}
                  onChange={(event) => setDraft((current) => ({ ...current, order: event.target.value }))}
                />
              </Field>
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{tCommon("visible")}</span>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={draft.visible}
                    onCheckedChange={(visible) => setDraft((current) => ({ ...current, visible }))}
                    label={tCommon("visible")}
                  />
                  <span className="text-xs text-muted">{t("visibleHint")}</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{tCommon("active")}</span>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={draft.active}
                    onCheckedChange={(active) => setDraft((current) => ({ ...current, active }))}
                    label={tCommon("active")}
                  />
                  <span className="text-xs text-muted">{t("activeHint")}</span>
                </div>
              </div>
            </div>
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
