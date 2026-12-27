import { useMatches } from "react-router-dom";
import type { ApiProduct } from "@/types/apiProduct";
import type { ChatInquiryProduct } from "@/types/chat";
import { toInquiryProduct } from "@/utils/inquiryProduct";

/** The product whose page the shopper is on, else null. */
export function usePageProduct(): ChatInquiryProduct | null {
  const matches = useMatches();
  const current = matches[matches.length - 1];
  if (!current?.pathname.startsWith("/product/")) return null;
  const { product } = (current.data ?? {}) as { product?: ApiProduct };
  return product ? toInquiryProduct(product) : null;
}
