import { apiClient } from "./client";
import type { StorefrontContent } from "@/types/storefront";
import type { BeResponse } from "@/types/api";

export const getStorefrontContent = async () => {
  const { data } = await apiClient.get<BeResponse<StorefrontContent>>("/storefront/public");
  return data;
};
