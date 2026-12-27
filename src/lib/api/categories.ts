import { apiClient } from "./client";
import type { ApiCategory, CategoryListParams } from "@/types/category";
import type { BeResponse, PaginatedData } from "@/types/api";

export const getCategories = async (params: CategoryListParams = {}) => {
  const { data } = await apiClient.get<BeResponse<PaginatedData<ApiCategory>>>("/category", {
    params,
  });
  return data;
};

export const getCategory = async (id: string) => {
  const { data } = await apiClient.get<BeResponse<ApiCategory>>(`/category/${id}`);
  return data;
};
