import type { OrderItemPayload } from "@/types/order";

export type DeliveryMethod = "delivery" | "pickup";

// Couriers price residential and business drop-offs differently.
export type AddressType = "residential" | "business";

export interface AddressFields {
  address: string;
  suburb: string;
  state: string;
  postcode: string;
}

/** POST /shipping/quote response, amounts in cents. */
export interface ApiShippingQuote {
  shipping_cost: number;
  standard_cost: number;
  calculated_cost: number;
  calculated: { cost: number; courier: string; service: string; transit_time: string | null } | null;
  currency: string;
}

// Checkout's shipping line, `amount` is in dollars like the rest of the cart.
export type ShippingQuoteState =
  | { status: "idle" }
  | { status: "needs_address" }
  | { status: "loading" }
  | { status: "ready"; amount: number; courier?: string }
  | { status: "error"; message: string };

export interface ShippingDetails {
  fullName: string;
  email: string;
  phone: string;
  deliveryMethod: DeliveryMethod;
  shippingAddress: AddressFields;
  addressType: AddressType;
  billingSameAsShipping: boolean;
  billingAddress: AddressFields;
  // "Email me offers and news", unticked by default (consent must be opt-in).
  marketingOptIn: boolean;
}

// POST /order/discount-quote: the order's one discount and its saving.
export interface DiscountQuote {
  discount: {
    name: string;
    code: string | null;
    is_automatic: boolean;
    discount_type: "percent" | "fixed" | "free_shipping";
    discount_value: number;
    // Which of the shopper's orders qualify (1 = first), null is open.
    min_order_number: number | null;
    max_order_number: number | null;
  } | null;
  amount: number; // cents
  shipping_waived: boolean;
}

export type DiscountQuoteState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; quote: DiscountQuote }
  | { status: "error"; message: string };

export interface ShippingQuotePayload {
  items: OrderItemPayload[];
  receiver: { postcode: string; suburb: string; state?: string; address_type?: AddressType };
}
