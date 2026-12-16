import { describe, expect, it } from "vitest";
import { postDraftSchema, userCreateSchema } from "../schemas";

const empty = { fa: "", en: "", ar: "" };

describe("postDraftSchema", () => {
  it("requires the selected language title and body", () => {
    const result = postDraftSchema.safeParse({
      title: { ...empty, fa: "عنوان" },
      body: empty,
      selected_language: "fa",
    });
    expect(result.success).toBe(false);
  });

  it("accepts a selected-language title and body with empty other locales", () => {
    const result = postDraftSchema.safeParse({
      title: { ...empty, en: "Title" },
      body: { ...empty, en: "Body" },
      selected_language: "en",
      status: "draft",
    });
    expect(result.success).toBe(true);
  });

  it("rejects an invalid published date", () => {
    const result = postDraftSchema.safeParse({
      title: { ...empty, fa: "عنوان" },
      body: { ...empty, fa: "متن" },
      selected_language: "fa",
      publishedAt: "not-a-date",
    });
    expect(result.success).toBe(false);
  });
});

describe("userCreateSchema", () => {
  it("rejects a short password and invalid email", () => {
    expect(userCreateSchema.safeParse({ email: "nope", password: "short" }).success).toBe(false);
  });

  it("accepts a valid author account", () => {
    expect(
      userCreateSchema.safeParse({ email: "author@lamahat.ir", password: "longenough", role: "author" })
        .success,
    ).toBe(true);
  });
});
