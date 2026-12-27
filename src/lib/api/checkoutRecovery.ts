import { apiClient } from "./client";
import type { CheckoutCapturePayload, RecoveryCart } from "@/types/checkoutRecovery";
import type { BeResponse } from "@/types/api";

/** Saves the checkout for a cart reminder; without consent it's dropped. */
export const captureCheckout = async (payload: CheckoutCapturePayload) => {
  const { data } = await apiClient.post<BeResponse<{ saved: boolean }>>("/checkout-recovery", payload);
  return data;
};

export const getRecoveryCart = async (token: string) => {
  const { data } = await apiClient.get<BeResponse<RecoveryCart>>(`/checkout-recovery/${token}`);
  return data;
};
