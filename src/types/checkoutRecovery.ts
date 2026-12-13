// Saved checkouts for cart reminders, mirroring the API's checkout-recovery.

export interface CartLineRef {
  product: string;
  quantity: number;
}

export interface CheckoutCapturePayload {
  email: string;
  first_name?: string;
  marketing_opt_in: boolean;
  items: CartLineRef[];
}

export interface RecoveryCart {
  items: CartLineRef[];
}
