import { apiClient } from "./client";
import type { BeResponse } from "./base";

export interface SubmitInquiryPayload {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export const submitInquiry = async (payload: SubmitInquiryPayload) => {
  const { data } = await apiClient.post<BeResponse<null>>("/inquiry", payload);
  return data;
};
