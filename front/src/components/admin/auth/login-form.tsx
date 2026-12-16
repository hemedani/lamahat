"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button, Field, Input } from "@/components/ui/admin";
import { login } from "@/lib/admin/actions/auth";
import { authErrorKey } from "@/lib/admin/auth-errors";

export function LoginForm({ nextPath }: { nextPath: string }) {
  const t = useTranslations("admin");
  const router = useRouter();

  const schema = useMemo(
    () =>
      z.object({
        email: z
          .string()
          .min(1, t("validation.emailRequired"))
          .email(t("validation.emailInvalid")),
        password: z.string().min(1, t("validation.passwordRequired")),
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
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    const result = await login(values);
    if (!result.success) {
      setError("root", { message: t(authErrorKey(result.body.message)) });
      return;
    }
    router.replace(nextPath);
    router.refresh();
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <Field label={t("common.email")} htmlFor="login-email" error={errors.email?.message} required>
        <Input
          id="login-email"
          type="email"
          inputMode="email"
          autoComplete="username"
          dir="ltr"
          className="text-start"
          aria-invalid={Boolean(errors.email)}
          {...register("email")}
        />
      </Field>

      <Field label={t("common.password")} htmlFor="login-password" error={errors.password?.message} required>
        <Input
          id="login-password"
          type="password"
          autoComplete="current-password"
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
        {isSubmitting ? t("login.submitting") : t("login.submit")}
      </Button>
    </form>
  );
}
