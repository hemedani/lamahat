"use client";

import { useState, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import {
  Button,
  Checkbox,
  Field,
  FieldSet,
  Input,
  Select,
  SelectItem,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ConfirmDialog,
  Textarea,
  useToast,
} from "@/components/ui/admin";
import type { BackendCategoryDTO, BackendLocale, BackendTagDTO, BlogPostDTO, LocalizedText } from "@/lib/api";
import { addPost, publishPost, removePost, unpublishPost, updatePost, updatePostRelations } from "@/lib/admin/actions/blogPost";
import type { Locale } from "@/i18n/routing";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { postDraftSchema } from "@/lib/admin/schemas";

const LOCALES: BackendLocale[] = ["fa", "en", "ar"];
const NONE = "__none";

interface Draft {
  title: Record<BackendLocale, string>;
  summary: Record<BackendLocale, string>;
  body: Record<BackendLocale, string>;
  slug: string;
  selected_language: BackendLocale;
  coverImage: string;
  publishedAt: string;
  status: "draft" | "published";
  categoryId: string;
  tagIds: string[];
}

function draftFrom(post: BlogPostDTO | null | undefined): Draft {
  const pick = (value: LocalizedText | undefined, item: BackendLocale) => value?.[item] ?? "";
  return {
    title: { fa: pick(post?.title, "fa"), en: pick(post?.title, "en"), ar: pick(post?.title, "ar") },
    summary: { fa: pick(post?.summary, "fa"), en: pick(post?.summary, "en"), ar: pick(post?.summary, "ar") },
    body: { fa: pick(post?.body, "fa"), en: pick(post?.body, "en"), ar: pick(post?.body, "ar") },
    slug: post?.slug ?? "",
    selected_language: post?.selected_language ?? "fa",
    coverImage: post?.coverImage ?? "",
    publishedAt: post?.publishedAt ? post.publishedAt.slice(0, 10) : "",
    status: post?.status === "published" ? "published" : "draft",
    categoryId: post?.category?._id ?? "",
    tagIds: post?.tags?.flatMap((tag) => (tag._id ? [tag._id] : [])) ?? [],
  };
}

function bag(value: Record<BackendLocale, string>): LocalizedText {
  return { fa: value.fa, en: value.en, ar: value.ar };
}

export function PostForm({
  post,
  categories,
  tags,
}: {
  post?: BlogPostDTO | null;
  categories: BackendCategoryDTO[];
  tags: BackendTagDTO[];
}) {
  const t = useTranslations("admin.posts");
  const tCommon = useTranslations("admin.common");
  const tErrors = useTranslations("admin.errors");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const { toast } = useToast();
  const [pending, startTransition] = useTransition();
  const [confirming, setConfirming] = useState(false);
  const [contentTab, setContentTab] = useState<BackendLocale>(post?.selected_language ?? "fa");
  const [deleting, startDelete] = useTransition();
  const [draft, setDraft] = useState<Draft>(() => draftFrom(post));
  const isRtl = locale === "fa" || locale === "ar";

  const errorText = (code: string) => {
    const key = code as Parameters<typeof tErrors>[0];
    return tErrors.has(key) ? tErrors(key) : tErrors("generic");
  };

  const setBag = (
    field: "title" | "summary" | "body",
    item: BackendLocale,
    value: string,
  ) => setDraft((current) => ({ ...current, [field]: { ...current[field], [item]: value } }));

  const submit = () => {
    const validation = postDraftSchema.safeParse(draft);
    if (!validation.success) {
      const message = validation.error.issues[0]?.message ?? "generic";
      toast({ title: errorText(message), variant: "error" });
      return;
    }

    startTransition(async () => {
      const payload = {
        title: bag(draft.title),
        summary: bag(draft.summary),
        body: bag(draft.body),
        slug: draft.slug,
        selected_language: draft.selected_language,
        coverImage: draft.coverImage,
        publishedAt: draft.publishedAt ? new Date(`${draft.publishedAt}T00:00:00Z`).toISOString() : undefined,
      };

      if (post?._id) {
        const updated = await updatePost(post._id, payload);
        if (!updated.success) {
          toast({ title: errorText(updated.body.message), variant: "error" });
          return;
        }
        const relations = await updatePostRelations(post._id, {
          categoryId: draft.categoryId || undefined,
          removeCategory: !draft.categoryId,
          tagIds: draft.tagIds,
        });
        if (!relations.success) {
          toast({ title: errorText(relations.body.message), variant: "error" });
          return;
        }
      } else {
        const created = await addPost({
          ...payload,
          categoryId: draft.categoryId || undefined,
          tagIds: draft.tagIds,
        });
        if (!created.success) {
          toast({ title: errorText(created.body.message), variant: "error" });
          return;
        }
        if (draft.status === "published" && created.body._id) {
          const published = await publishPost(created.body._id);
          if (!published.success) {
            toast({ title: errorText(published.body.message), variant: "error" });
            return;
          }
        }
      }

      if (post?._id && draft.status !== (post.status === "published" ? "published" : "draft")) {
        const transition =
          draft.status === "published" ? await publishPost(post._id) : await unpublishPost(post._id);
        if (!transition.success) {
          toast({ title: errorText(transition.body.message), variant: "error" });
          return;
        }
      }

      toast({ title: tCommon("created"), variant: "success" });
      router.push("/admin/posts");
      router.refresh();
    });
  };

  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <FieldSet legend={t("content")} description={t("languageHint")}>
        <Tabs
          dir={locale === "en" ? "ltr" : "rtl"}
          value={contentTab}
          onValueChange={(value) => setContentTab(value as BackendLocale)}
        >
          <TabsList>
            {LOCALES.map((item) => (
              <TabsTrigger key={item} value={item}>
                {item.toUpperCase()}
              </TabsTrigger>
            ))}
          </TabsList>
          {LOCALES.map((item) => (
            <TabsContent key={item} value={item}>
              <div className="flex flex-col gap-4">
                <Field label={t("titles")} htmlFor={`title-${item}`}>
                  <Input
                    id={`title-${item}`}
                    dir={item === "en" ? "ltr" : "rtl"}
                    value={draft.title[item]}
                    onChange={(event) => setBag("title", item, event.target.value)}
                  />
                </Field>
                <Field label={t("summaries")} htmlFor={`summary-${item}`}>
                  <Textarea
                    id={`summary-${item}`}
                    dir={item === "en" ? "ltr" : "rtl"}
                    className="min-h-20"
                    value={draft.summary[item]}
                    onChange={(event) => setBag("summary", item, event.target.value)}
                  />
                </Field>
                <div className="grid gap-4 xl:grid-cols-2">
                  <Field label={t("bodies")} htmlFor={`body-${item}`}>
                    <Textarea
                      id={`body-${item}`}
                      dir={item === "en" ? "ltr" : "rtl"}
                      className="min-h-64 font-mono text-sm"
                      value={draft.body[item]}
                      onChange={(event) => setBag("body", item, event.target.value)}
                    />
                  </Field>
                  <div className="min-h-64 overflow-auto rounded-xl border border-line bg-surface p-4">
                    {draft.body[item].trim() ? (
                      <ArticleBody body={draft.body[item]} />
                    ) : (
                      <p className="text-sm text-muted">{t("previewEmpty")}</p>
                    )}
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </FieldSet>

      <FieldSet legend={t("metadata")}>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label={t("selectedLanguage")} htmlFor="post-language">
            <Select
              dir={isRtl ? "rtl" : "ltr"}
              value={draft.selected_language}
              onValueChange={(value) => setDraft((current) => ({ ...current, selected_language: value as BackendLocale }))}
            >
              {LOCALES.map((item) => (
                <SelectItem key={item} value={item}>
                  {item.toUpperCase()}
                </SelectItem>
              ))}
            </Select>
          </Field>

          <Field label={tCommon("status")} htmlFor="post-status">
            <Select
              dir={isRtl ? "rtl" : "ltr"}
              value={draft.status}
              onValueChange={(value) =>
                setDraft((current) => ({ ...current, status: value as "draft" | "published" }))
              }
            >
              <SelectItem value="draft">{t("draft")}</SelectItem>
              <SelectItem value="published">{t("published")}</SelectItem>
            </Select>
          </Field>

          <Field label={tCommon("slug")} htmlFor="post-slug">
            <Input
              id="post-slug"
              dir="ltr"
              value={draft.slug}
              onChange={(event) => setDraft((current) => ({ ...current, slug: event.target.value }))}
            />
          </Field>

          <Field label={tCommon("category")} htmlFor="post-category" hint={t("categoryHint")}>
            <Select
              dir={isRtl ? "rtl" : "ltr"}
              value={draft.categoryId || NONE}
              onValueChange={(value) =>
                setDraft((current) => ({ ...current, categoryId: value === NONE ? "" : value }))
              }
            >
              <SelectItem value={NONE}>{tCommon("all")}</SelectItem>
              {categories.flatMap((category) =>
                category._id ? (
                  <SelectItem key={category._id} value={category._id}>
                    {category.name?.[locale] ?? category.name?.fa ?? category.slug ?? category._id}
                  </SelectItem>
                ) : [],
              )}
            </Select>
          </Field>

          <Field label={tCommon("publishedAt")} htmlFor="post-publishedAt" hint={t("publishedAtHint")}>
            <Input
              id="post-publishedAt"
              type="date"
              dir="ltr"
              value={draft.publishedAt}
              onChange={(event) => setDraft((current) => ({ ...current, publishedAt: event.target.value }))}
            />
          </Field>

          <Field label={tCommon("coverImage")} htmlFor="post-cover" hint={t("coverHint")} className="md:col-span-2">
            <Input
              id="post-cover"
              dir="ltr"
              value={draft.coverImage}
              onChange={(event) => setDraft((current) => ({ ...current, coverImage: event.target.value }))}
            />
          </Field>
        </div>

        <Field label={tCommon("tags")} hint={t("tagsHint")}>
          <div className="flex flex-wrap gap-3">
            {tags.map((tag) =>
              tag._id ? (
                <label key={tag._id} className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-ink-soft">
                  <Checkbox
                    checked={draft.tagIds.includes(tag._id)}
                    onCheckedChange={(checked) =>
                      setDraft((current) => ({
                        ...current,
                        tagIds:
                          checked === true
                            ? [...current.tagIds, tag._id!]
                            : current.tagIds.filter((id) => id !== tag._id),
                      }))
                    }
                  />
                  {tag.name ?? tag.slug}
                </label>
              ) : [],
            )}
          </div>
        </Field>
      </FieldSet>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="ghost" size="sm">
          <Link href="/admin/posts">{t("back")}</Link>
        </Button>
        {post?._id ? (
          <Button variant="ghost" size="sm" className="text-danger" onClick={() => setConfirming(true)}>
            {t("delete")}
          </Button>
        ) : null}
        <Button type="submit" loading={pending}>
          {pending ? tCommon("saving") : tCommon("save")}
        </Button>
      </div>

      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title={t("delete")}
        description={draft.title[locale as BackendLocale] || draft.title.fa}
        confirmLabel={tCommon("confirmDelete")}
        cancelLabel={tCommon("cancel")}
        danger
        loading={deleting}
        closeLabel={tCommon("close")}
        onConfirm={() => {
          if (!post?._id) return;
          startDelete(async () => {
            const result = await removePost(post._id!);
            if (!result.success) {
              const key = result.body.message as Parameters<typeof tErrors>[0];
              toast({ title: tErrors.has(key) ? tErrors(key) : tErrors("generic"), variant: "error" });
              return;
            }
            toast({ title: tCommon("deleted"), variant: "success" });
            router.push("/admin/posts");
          });
        }}
      />
    </form>
  );
}
