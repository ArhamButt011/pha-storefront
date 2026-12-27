import type { ApiProduct } from "@/types/apiProduct";
import type { ChatInquiryProduct } from "@/types/chat";
import { formatProductTitle } from "@/utils/productTitle";

/** What the chat needs to show and link a product. */
export const toInquiryProduct = (product: ApiProduct): ChatInquiryProduct => ({
  id: product._id,
  title: formatProductTitle(product.title),
  image: product.attachments?.[0]?.url ?? null,
});
