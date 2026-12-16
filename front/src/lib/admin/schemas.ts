import { z } from "zod";

const localized = z.object({
  fa: z.string(),
  en: z.string(),
  ar: z.string(),
});

const dateInput = z
  .string()
  .optional()
  .refine((value) => !value || !Number.isNaN(Date.parse(value)), { message: "generic" });

export const postDraftSchema = z
  .object({
    title: localized,
    summary: localized.optional(),
    body: localized,
    slug: z.string().optional(),
    selected_language: z.enum(["fa", "en", "ar"]),
    coverImage: z.string().optional(),
    publishedAt: dateInput,
    status: z.enum(["draft", "published"]),
    categoryId: z.string().optional(),
    tagIds: z.array(z.string()).default([]),
  })
  .superRefine((value, ctx) => {
    if (!value.title[value.selected_language].trim()) {
      ctx.addIssue({ code: "custom", message: "selectedTitleRequired", path: ["title"] });
    }
    if (!value.body[value.selected_language].trim()) {
      ctx.addIssue({ code: "custom", message: "selectedBodyRequired", path: ["body"] });
    }
  });

export type PostDraft = z.infer<typeof postDraftSchema>;

export const userCreateSchema = z.object({
  email: z.string().trim().email({ message: "invalidEmail" }),
  password: z.string().min(8, { message: "passwordShort" }),
  displayName: z.string().trim().max(80, { message: "generic" }).optional(),
  role: z.enum(["user", "author", "admin"]).optional(),
});

export type UserCreateDraft = z.infer<typeof userCreateSchema>;
