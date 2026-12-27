import { apiClient } from "./client";
import type { DiscountQuote } from "@/types/checkout";
import type { BeResponse } from "@/types/api";
import type { ApiOrder, ApiOrderCreated, CreateOrderPayload, DiscountQuotePayload } from "@/types/order";

export const createOrder = async (payload: CreateOrderPayload) => {
  const { data } = await apiClient.post<BeResponse<ApiOrderCreated>>(
    "/order",
    payload,
  );
  return data;
};

export const getOrder = async (orderId: string, token: string) => {
  const { data } = await apiClient.get<BeResponse<ApiOrder>>(
    `/order/${orderId}`,
    { params: { token } },
  );
  return data;
};

/** Which discount the server would apply to this cart, and how much. */
export const quoteDiscount = async (payload: DiscountQuotePayload) => {
  const { data } = await apiClient.post<BeResponse<DiscountQuote>>("/order/discount-quote", payload);
  return data;
};
