import { apiClient } from "./client";
import type { CustomerQuote, QuoteAnswerInput } from "@/types/quote";
import type { BeResponse } from "@/types/api";

const quoteUrl = (token: string) => `/quotes/public/${encodeURIComponent(token)}`;

export const getCustomerQuote = async (token: string) => {
  const { data } = await apiClient.get<BeResponse<CustomerQuote>>(quoteUrl(token));
  return data;
};

export const answerQuote = async (token: string, answer: QuoteAnswerInput) => {
  const { data } = await apiClient.post<BeResponse<CustomerQuote>>(`${quoteUrl(token)}/answer`, answer);
  return data;
};
