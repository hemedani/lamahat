"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import {
  Badge,
  Button,
  ConfirmDialog,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Field,
  Input,
  Select,
  SelectItem,
  TBody,
  TD,
  TH,
  THead,
  TR,
  TableWrap,
  useToast,
} from "@/components/ui/admin";
import { TrashIcon } from "@/components/ui/icons";
import type { BackendUserDTO } from "@/lib/api";
import { userCreateSchema } from "@/lib/admin/schemas";
import {
  createAdminUser,
  removeAdminUser,
  resetAdminUserPassword,
  updateAdminUser,
} from "@/lib/admin/actions/users";

type Role = "user" | "author" | "admin";
type Status = "active" | "suspended" | "deleted";

export function UsersClient({ rows }: { rows: BackendUserDTO[] }) {
  const t = useTranslations("admin.users");
  const tRoles = useTranslations("admin.roles");
  const tCommon = useTranslations("admin.common");
  const tErrors = useTranslations("admin.errors");
  const router = useRouter();
  const { toast } = useToast();
  const [pending, startTransition] = useTransition();
  const [drafts, setDrafts] = useState<Record<string, { role?: Role; status?: Status }>>({});
  const [creating, setCreating] = useState(false);
  const [resetting, setResetting] = useState<BackendUserDTO | null>(null);
  const [deleting, setDeleting] = useState<BackendUserDTO | null>(null);
  const [form, setForm] = useState({ email: "", displayName: "", password: "", role: "author" as Role });
  const [newPassword, setNewPassword] = useState("");

  const errorText = (code: string) => {
    const key = code as Parameters<typeof tErrors>[0];
    return tErrors.has(key) ? tErrors(key) : tErrors("generic");
  };

  const save = (row: BackendUserDTO) => {
    if (!row._id) return;
    const draft = drafts[row._id] ?? {};
    startTransition(async () => {
      const result = await updateAdminUser(row._id!, {
        role: draft.role ?? row.role,
        status: draft.status ?? row.status,
      });
      if (!result.success) {
        toast({ title: errorText(result.body.message), variant: "error" });
        return;
      }
      toast({ title: t("saved"), variant: "success" });
      router.refresh();
    });
  };

  const create = () => {
    const validation = userCreateSchema.safeParse(form);
    if (!validation.success) {
      const message = validation.error.issues[0]?.message ?? "generic";
      toast({ title: errorText(message), variant: "error" });
      return;
    }
    startTransition(async () => {
      const result = await createAdminUser(form);
      if (!result.success) {
        toast({ title: errorText(result.body.message), variant: "error" });
        return;
      }
      toast({ title: t("created"), variant: "success" });
      setCreating(false);
      setForm({ email: "", displayName: "", password: "", role: "author" });
      router.refresh();
    });
  };

  const reset = () => {
    if (!resetting?._id) return;
    startTransition(async () => {
      const result = await resetAdminUserPassword(resetting._id!, newPassword);
      if (!result.success) {
        toast({ title: errorText(result.body.message), variant: "error" });
        return;
      }
      toast({ title: t("passwordReset"), variant: "success" });
      setResetting(null);
      setNewPassword("");
    });
  };

  const remove = () => {
    if (!deleting?._id) return;
    startTransition(async () => {
      const result = await removeAdminUser(deleting._id!);
      if (!result.success) {
        toast({ title: errorText(result.body.message), variant: "error" });
        return;
      }
      toast({ title: tCommon("deleted"), variant: "success" });
      setDeleting(null);
      router.refresh();
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <Button size="sm" onClick={() => setCreating(true)}>
          {t("new")}
        </Button>
      </div>

      <TableWrap>
        <table className="admin-table">
          <THead>
            <TR>
              <TH>{tCommon("name")}</TH>
              <TH>{tCommon("email")}</TH>
              <TH>{t("role")}</TH>
              <TH>{t("status")}</TH>
              <TH className="text-end">{tCommon("actions")}</TH>
            </TR>
          </THead>
          <TBody>
            {rows.map((row) => {
              const draft = row._id ? drafts[row._id] ?? {} : {};
              return (
                <TR key={row._id ?? row.email}>
                  <TD className="font-medium text-ink">{row.displayName ?? "—"}</TD>
                  <TD className="text-muted" dir="ltr">{row.email ?? "—"}</TD>
                  <TD>
                    <Select
                      value={draft.role ?? row.role ?? "user"}
                      onValueChange={(value) =>
                        row._id
                          ? setDrafts((current) => ({
                              ...current,
                              [row._id!]: { ...current[row._id!], role: value as Role },
                            }))
                          : undefined
                      }
                    >
                      <SelectItem value="user">{tRoles("user")}</SelectItem>
                      <SelectItem value="author">{tRoles("author")}</SelectItem>
                      <SelectItem value="admin">{tRoles("admin")}</SelectItem>
                    </Select>
                  </TD>
                  <TD>
                    <div className="flex items-center gap-2">
                      <Badge variant={row.status === "active" ? "success" : "outline"}>
                        {t(`statuses.${row.status ?? "active"}`)}
                      </Badge>
                      <Select
                        value={draft.status ?? row.status ?? "active"}
                        onValueChange={(value) =>
                          row._id
                            ? setDrafts((current) => ({
                                ...current,
                                [row._id!]: { ...current[row._id!], status: value as Status },
                              }))
                            : undefined
                        }
                      >
                        <SelectItem value="active">{t("statuses.active")}</SelectItem>
                        <SelectItem value="suspended">{t("statuses.suspended")}</SelectItem>
                        <SelectItem value="deleted">{t("statuses.deleted")}</SelectItem>
                      </Select>
                    </div>
                  </TD>
                  <TD>
                    <div className="flex justify-end gap-1">
                      <Button size="sm" variant="secondary" loading={pending} onClick={() => save(row)}>
                        {t("save")}
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => setResetting(row)}>
                        {t("resetPassword")}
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
              );
            })}
          </TBody>
        </table>
      </TableWrap>

      <Dialog open={creating} onOpenChange={setCreating}>
        <DialogContent closeLabel={tCommon("close")}>
          <DialogHeader>
            <DialogTitle>{t("new")}</DialogTitle>
            <DialogDescription>{t("createDescription")}</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <Field label={tCommon("email")} htmlFor="user-email">
              <Input
                id="user-email"
                type="email"
                dir="ltr"
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              />
            </Field>
            <Field label={tCommon("displayName")} htmlFor="user-name">
              <Input
                id="user-name"
                value={form.displayName}
                onChange={(event) => setForm((current) => ({ ...current, displayName: event.target.value }))}
              />
            </Field>
            <Field label={tCommon("password")} htmlFor="user-password" hint={t("passwordHint")}>
              <Input
                id="user-password"
                type="password"
                dir="ltr"
                value={form.password}
                onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              />
            </Field>
            <Field label={t("role")} htmlFor="user-role">
              <Select value={form.role} onValueChange={(value) => setForm((current) => ({ ...current, role: value as Role }))}>
                <SelectItem value="user">{tRoles("user")}</SelectItem>
                <SelectItem value="author">{tRoles("author")}</SelectItem>
                <SelectItem value="admin">{tRoles("admin")}</SelectItem>
              </Select>
            </Field>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost" size="sm" disabled={pending}>
                {tCommon("cancel")}
              </Button>
            </DialogClose>
            <Button size="sm" loading={pending} onClick={create}>
              {tCommon("create")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(resetting)} onOpenChange={(value) => (value ? undefined : setResetting(null))}>
        <DialogContent closeLabel={tCommon("close")}>
          <DialogHeader>
            <DialogTitle>{t("resetPassword")}</DialogTitle>
            <DialogDescription>{resetting?.email}</DialogDescription>
          </DialogHeader>
          <Field label={tCommon("password")} htmlFor="reset-password" hint={t("passwordHint")}>
            <Input
              id="reset-password"
              type="password"
              dir="ltr"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
            />
          </Field>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost" size="sm" disabled={pending}>
                {tCommon("cancel")}
              </Button>
            </DialogClose>
            <Button size="sm" loading={pending} onClick={reset}>
              {tCommon("save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(value) => (value ? undefined : setDeleting(null))}
        title={t("deleteTitle")}
        description={deleting?.email}
        confirmLabel={tCommon("confirmDelete")}
        cancelLabel={tCommon("cancel")}
        closeLabel={tCommon("close")}
        danger
        loading={pending}
        onConfirm={remove}
      />
    </div>
  );
}
