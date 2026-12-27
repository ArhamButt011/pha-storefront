export type PaymentBrand = "visa" | "mastercard" | "amex" | "afterpay" | "zip";

export interface BnplOption {
  brand: PaymentBrand;
  tagline: string;
  learnMoreUrl: string;
}

export interface CreateIntentPayload {
  order_id: string;
  token: string;
}

export interface CreateIntentData {
  payment_id: string;
  client_secret: string;
  // This store's own Stripe key, not a platform one; see getStripe.
  stripe_publishable_key: string;
}
