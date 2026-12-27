import { apiClient } from "./client";
import type { ApiProduct, ProductListData, ProductListParams, SuggestProductsData } from "@/types/apiProduct";
import type { BeResponse } from "@/types/api";

export const getProducts = async (params: ProductListParams = {}) => {
  const { data } = await apiClient.get<BeResponse<ProductListData>>(
    "/product",
    { params },
  );
  return data;
};

// Current data for these products; unpublished or deleted ones are absent.
export const getProductsByIds = (ids: string[]) =>
  getProducts({ ids: ids.join(","), limit: Math.min(Math.max(ids.length, 1), 100) });

export const getProductBySlug = async (slug: string) => {
  const { data } = await apiClient.get<BeResponse<ApiProduct>>(
    `/product/${slug}`,
  );
  return data;
};

// Typesense autocomplete for the header search's live dropdown.
export const getSearchSuggestions = async (q: string, limit = 6) => {
  const { data } = await apiClient.get<BeResponse<SuggestProductsData>>(
    "/product/search/suggest",
    { params: { q, limit } },
  );
  return data;
};
