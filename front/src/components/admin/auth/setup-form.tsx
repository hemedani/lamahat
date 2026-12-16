"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button, Field, Input } from "@/components/ui/admin";
import { setupFirstAdmin } from "@/lib/admin/actions/auth";
import { authErrorKey } from "@/lib/admin/auth-errors";

export function SetupForm({ nextPath }: { nextPath: string }) {
  const t = useTranslations("admin");
  const router = useRouter();

  const schema = useMemo(
    () =>
      z.object({
        email: z
          .string()
          .min(1, t("validation.emailRequired"))
          .email(t("validation.emailInvalid")),
        password: z.string().min(8, t("validation.passwordMin")),
        displayName: z.string().max(80, t("validation.displayNameMax")).optional(),
      }),
    [t],
  );

  type Values = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "", displayName: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    const result = await setupFirstAdmin({
      email: values.email,
      password: values.password,
      displayName: values.displayName,
    });
    if (!result.success) {
      setError("root", { message: t(authErrorKey(result.body.message)) });
      return;
    }
    router.replace(nextPath);
    router.refresh();
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <Field label={t("common.email")} htmlFor="setup-email" error={errors.email?.message} required>
        <Input
          id="setup-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          dir="ltr"
          className="text-start"
          aria-invalid={Boolean(errors.email)}
          {...register("email")}
        />
      </Field>

      <Field
        label={t("common.displayName")}
        htmlFor="setup-display-name"
        error={errors.displayName?.message}
        hint={t("common.optional")}
      >
        <Input
          id="setup-display-name"
          type="text"
          autoComplete="name"
          aria-invalid={Boolean(errors.displayName)}
          {...register("displayName")}
        />
      </Field>

      <Field
        label={t("common.password")}
        htmlFor="setup-password"
        error={errors.password?.message}
        hint={t("validation.passwordMin")}
        required
      >
        <Input
          id="setup-password"
          type="password"
          autoComplete="new-password"
          dir="ltr"
          className="text-start"
          aria-invalid={Boolean(errors.password)}
          {...register("password")}
        />
      </Field>

      {errors.root?.message ? (
        <p className="rounded-xl border border-rose/40 bg-rose/5 px-3 py-2 text-xs leading-5 text-rose" role="alert">
          {errors.root.message}
        </p>
      ) : null}

      <Button type="submit" size="lg" loading={isSubmitting} className="mt-1 w-full">
        {isSubmitting ? t("setup.submitting") : t("setup.submit")}
      </Button>
    </form>
  );
}
