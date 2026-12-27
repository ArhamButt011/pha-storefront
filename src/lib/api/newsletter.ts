import { apiClient } from "./client";
import type { BeResponse } from "@/types/api";
import type { SubscribeNewsletterPayload, SubscribeNewsletterResult } from "@/types/newsletter";

export const subscribeNewsletter = async (payload: SubscribeNewsletterPayload) => {
  const { data } = await apiClient.post<BeResponse<SubscribeNewsletterResult | null>>(
    "/newsletter",
    payload,
  );
  return data;
};
