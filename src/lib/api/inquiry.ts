import { apiClient } from "./client";
import type { BeResponse } from "@/types/api";
import type { SubmitInquiryPayload } from "@/types/inquiry";

export const submitInquiry = async (payload: SubmitInquiryPayload) => {
  const { data } = await apiClient.post<BeResponse<null>>("/inquiry", payload);
  return data;
};
