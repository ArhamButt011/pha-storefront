// Quotation opened from its email, mirroring pha-dashboard's quote.service.

export type QuoteStatus = "draft" | "sent" | "offered" | "accepted" | "declined" | "converted" | "expired";

// Every amount is integer cents, GST-inclusive.
export interface QuoteItem {
  item_id: string;
  name: string;
  sku: string | null;
  note: string | null;
  unit_price: number;
  quantity: number;
  discount_amount: number;
  image: string | null;
  product_slug: string | null;
}

export interface QuoteResponse {
  item_ids: string[];
  total: number;
  // What they asked to pay; null when they took the quoted price.
  offer_total: number | null;
  message: string | null;
  responded_at: string;
}

export interface CustomerQuote {
  store_name: string;
  quote_number: string;
  customer_name: string;
  status: QuoteStatus;
  items: QuoteItem[];
  shipping_cost: number;
  total: number;
  note: string | null;
  valid_until: string | null;
  response: QuoteResponse | null;
}

export interface QuoteAnswerInput {
  item_ids: string[];
  offer_total?: number;
  message?: string;
}
