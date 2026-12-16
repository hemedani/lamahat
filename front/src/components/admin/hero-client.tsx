"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Button, Field, Select, SelectItem, useToast } from "@/components/ui/admin";
import type { BackendLocale, BlogPostDTO } from "@/lib/api";
import { setHero } from "@/lib/admin/actions/hero";
import { localizedValue } from "@/lib/admin/format";
import { LOCALE_LABELS } from "@/lib/format";
import type { Locale } from "@/i18n/routing";

const NONE = "__none";
const LOCALES: BackendLocale[] = ["fa", "en", "ar"];

export function HeroClient({
  posts,
  current,
  locale,
}: {
  posts: BlogPostDTO[];
  current: Record<BackendLocale, BlogPostDTO | null>;
  locale: Locale;
}) {
  const t = useTranslations("admin.hero");
  const tCommon = useTranslations("admin.common");
  const tErrors = useTranslations("admin.errors");
  const router = useRouter();
  const { toast } = useToast();
  const [pending, startTransition] = useTransition();
  const [values, setValues] = useState<Record<BackendLocale, string>>({
    fa: current.fa?._id ?? NONE,
    en: current.en?._id ?? NONE,
    ar: current.ar?._id ?? NONE,
  });

  const save = () => {
    startTransition(async () => {
      for (const item of LOCALES) {
        const result = await setHero(item, values[item] === NONE ? null : values[item]);
        if (!result.success) {
          const key = result.body.message as Parameters<typeof tErrors>[0];
          toast({ title: tErrors.has(key) ? tErrors(key) : tErrors("generic"), variant: "error" });
          return;
        }
      }
      toast({ title: t("saved"), variant: "success" });
      router.refresh();
    });
  };

  if (posts.length === 0) return <p className="text-sm text-muted">{t("empty")}</p>;

  return (
    <div className="flex max-w-xl flex-col gap-5">
      {LOCALES.map((item) => (
        <Field key={item} label={`${t("locale")} · ${LOCALE_LABELS[item].native}`}>
          <Select
            dir={LOCALE_LABELS[item].dir}
            value={values[item]}
            onValueChange={(value) => setValues((currentValues) => ({ ...currentValues, [item]: value }))}
          >
            <SelectItem value={NONE}>{t("none")}</SelectItem>
            {posts.flatMap((post) =>
              post._id ? (
                <SelectItem key={post._id} value={post._id}>
                  {localizedValue(post.title, locale) || post.slug || post._id}
                </SelectItem>
              ) : [],
            )}
          </Select>
        </Field>
      ))}
      <Button onClick={save} loading={pending} className="self-start">
        {pending ? tCommon("saving") : t("save")}
      </Button>
    </div>
  );
}
