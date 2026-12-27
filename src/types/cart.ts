import type { ShippingMethod } from "@/types/apiProduct";

export interface CartItem {
  id: string;
  title: string;
  brand: string;
  img: string;
  price: number;
  quantity: number;
  /** Category label shown on the cart line, e.g. "Brakes" */
  category?: string;
  /** Fitment / spec line, e.g. "Vehicle: BMW M3 (G80) | 6-Piston Front" */
  meta?: string;
  /** Delivery note, e.g. "Ships from AU Depot" */
  shippingNote?: string;
  /** Per-item shipping surcharge from the backend, null/0 = free */
  shippingCost?: number | null;
  /** "calculated" is priced by courier quote at checkout, not shippingCost */
  shippingMethod?: ShippingMethod;
  /** Stock when added to the cart; null = untracked/unlimited */
  maxQuantity?: number | null;
}

/** Product fields refreshed from the server; quantity and fitment stay. */
export type CartItemUpdate = Pick<
  CartItem,
  "id" | "title" | "brand" | "img" | "price" | "shippingNote" | "shippingCost" | "shippingMethod" | "maxQuantity"
>;
