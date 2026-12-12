import { FEATURED_COLLECTIONS } from "@/constants/collections";
import type { ApiCategory, FeaturedCollectionLink } from "@/types/category";

/** Collections whose category exists, in their configured order. */
export function toCollectionLinks(categories: ApiCategory[]): FeaturedCollectionLink[] {
  const idBySlug = new Map(categories.map((c) => [c.slug, c._id]));
  return FEATURED_COLLECTIONS.flatMap((collection) => {
    const categoryId = idBySlug.get(collection.slug);
    return categoryId ? [{ ...collection, categoryId }] : [];
  });
}
