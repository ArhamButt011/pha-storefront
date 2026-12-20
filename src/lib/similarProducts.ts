import { SIMILAR_ITEMS_LIMIT } from "@/constants/product";
import { getProducts, type ProductListParams } from "@/lib/api/product";
import type { ApiProduct } from "@/types/apiProduct";

/** Same part type for the same vehicle first, then the rest of the type. */
export async function loadSimilarProducts(product: ApiProduct): Promise<ApiProduct[]> {
  const categories = product.categories?.[0]?._id;
  const { make, model } = product.vehicle ?? {};
  // In the HTML, so crawlers follow these links; a failure hides the row.
  const fetchItems = (params: ProductListParams) =>
    getProducts({ ...params, limit: SIMILAR_ITEMS_LIMIT + 1 })
      .then((res) => res.data.items)
      .catch((): ApiProduct[] => []);

  const lists = await Promise.all([
    categories && make ? fetchItems({ categories, make, model: model ?? undefined }) : [],
    categories ? fetchItems({ categories }) : [],
  ]);
  const unique = new Map(lists.flat().map((p) => [p._id, p]));
  unique.delete(product._id);
  return [...unique.values()].slice(0, SIMILAR_ITEMS_LIMIT);
}
