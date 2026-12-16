import { type ActFn, type Document, ObjectId } from "lesan";
import { blogPost } from "../../../mod.ts";
import { projectionOrPure, throwError } from "@lib";

type Locale = "en" | "fa" | "ar";

const LOCALE_ORDER: Locale[] = ["en", "fa", "ar"];

const withoutLocale = (locales: unknown, locale: Locale): Locale[] =>
  Array.isArray(locales)
    ? (locales as Locale[]).filter((l) => l !== locale)
    : [];

const clearLocaleFromOthers = async (locale: Locale, exceptId?: ObjectId) => {
  const filter: Document = { heroLocales: locale };
  if (exceptId) filter._id = { $ne: exceptId };

  const others = await blogPost.find({
    filters: filter,
    projection: { _id: 1, heroLocales: 1 },
  }).toArray();

  for (const other of others) {
    const next = withoutLocale(other.heroLocales, locale);
    const update: Document = { $set: { updatedAt: new Date() } };
    if (next.length) (update.$set as Document).heroLocales = next;
    else update.$unset = { heroLocales: "" };

    await blogPost.findOneAndUpdate({
      filter: { _id: other._id },
      update,
      projection: { _id: 1 },
    });
  }
};

export const setHeroFn: ActFn = async (body) => {
  const { set: { locale, blogPostId }, get } = body.details;
  const projection = projectionOrPure(get, "blogPost");

  if (!blogPostId) {
    await clearLocaleFromOthers(locale as Locale);
    return null;
  }

  const targetId = new ObjectId(String(blogPostId));
  const target = await blogPost.findOne({
    filters: { _id: targetId },
    projection: { _id: 1, status: 1, heroLocales: 1 },
  });
  if (!target) throwError("post not found");
  if (target.status !== "published") throwError("post must be published");

  await clearLocaleFromOthers(locale as Locale, targetId);

  const next = [
    ...new Set([
      ...withoutLocale(target.heroLocales, locale as Locale),
      locale as Locale,
    ]),
  ];
  next.sort((a, b) => LOCALE_ORDER.indexOf(a) - LOCALE_ORDER.indexOf(b));

  await blogPost.findOneAndUpdate({
    filter: { _id: targetId },
    update: { $set: { heroLocales: next, updatedAt: new Date() } },
    projection: { _id: 1 },
  });

  return await blogPost.findOne({
    filters: { _id: targetId },
    projection,
  });
};
