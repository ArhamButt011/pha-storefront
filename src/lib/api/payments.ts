import { apiClient } from "./client";
import type { BeResponse } from "@/types/api";
import type { CreateIntentData, CreateIntentPayload } from "@/types/payment";

export const createPaymentIntent = async (payload: CreateIntentPayload) => {
  const { data } = await apiClient.post<BeResponse<CreateIntentData>>(
    "/payment/create-intent",
    payload,
  );
  return data;
};
