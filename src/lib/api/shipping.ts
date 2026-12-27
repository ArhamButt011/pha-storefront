import { apiClient } from "./client";
import type { ApiShippingQuote, ShippingQuotePayload } from "@/types/checkout";
import type { BeResponse } from "@/types/api";

// Same rates the order is charged at; the server caches quotes for 15 minutes.
export const getShippingQuote = async (payload: ShippingQuotePayload) => {
  const { data } = await apiClient.post<BeResponse<ApiShippingQuote>>("/shipping/quote", payload);
  return data;
};
