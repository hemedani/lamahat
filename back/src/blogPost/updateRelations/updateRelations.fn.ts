import { type ActFn, ObjectId } from "lesan";
import { blogPost } from "../../../mod.ts";

export const updateRelationsFn: ActFn = async (body) => {
  const { set: { _id, categoryId, removeCategory, tagIds }, get } =
    body.details;
  const modelId = new ObjectId(_id as string);

  // Clear the single category relation: read the current id, then remove.
  if (removeCategory) {
    const cur = await blogPost.findOne({
      filters: { _id: modelId },
      projection: { category: { _id: 1 } },
    });
    const catId = cur?.category?._id;
    if (catId) {
      await blogPost.removeRelation({
        filters: { _id: modelId },
        relations: {
          category: { _ids: catId, relatedRelations: { posts: true } },
        },
        projection: { _id: 1 },
      });
    }
  }

  // Set/replace the single category relation.
  if (categoryId) {
    await blogPost.addRelation({
      filters: { _id: modelId },
      relations: {
        category: {
          _ids: new ObjectId(categoryId as string),
          relatedRelations: { posts: true },
        },
      },
      projection: { _id: 1 },
      replace: true,
    });
  }

  // Tags (multiple): an empty array clears all; a non-empty array replaces.
  if (tagIds !== undefined) {
    if (tagIds.length === 0) {
      const cur = await blogPost.findOne({
        filters: { _id: modelId },
        projection: { tags: { _id: 1 } },
      });
      const existing = (cur?.tags ?? []) as { _id: unknown }[];
      if (existing.length) {
        await blogPost.removeRelation({
          filters: { _id: modelId },
          relations: {
            tags: {
              _ids: existing.map((t) => new ObjectId(String(t._id))),
              relatedRelations: { posts: true },
            },
          },
          projection: { _id: 1 },
        });
      }
    } else {
      await blogPost.addRelation({
        filters: { _id: modelId },
        relations: {
          tags: {
            _ids: tagIds.map((t: string) => new ObjectId(t as string)),
            relatedRelations: { posts: true },
          },
        },
        projection: { _id: 1 },
        replace: true,
      });
    }
  }

  return await blogPost.findOne({ filters: { _id: modelId }, projection: get });
};
