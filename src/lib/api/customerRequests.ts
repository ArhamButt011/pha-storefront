import { apiClient } from "./client";
import type { PartRequestInput, ReturnableOrder, ReturnLookupInput, ReturnRequestInput, StockAlertInput } from "@/types/customerRequest";
import type { BeResponse } from "@/types/api";

export const submitPartRequest = async (payload: PartRequestInput) => {
  const { data } = await apiClient.post<BeResponse<null>>("/part-requests", payload);
  return data;
};

export const submitStockAlert = async (payload: StockAlertInput) => {
  const { data } = await apiClient.post<BeResponse<null>>("/stock-alerts", payload);
  return data;
};

export const findReturnableOrder = async (payload: ReturnLookupInput) => {
  const { data } = await apiClient.post<BeResponse<ReturnableOrder>>("/returns/lookup", payload);
  return data;
};

export const submitReturnRequest = async (payload: ReturnRequestInput) => {
  const { data } = await apiClient.post<BeResponse<null>>("/returns", payload);
  return data;
};
