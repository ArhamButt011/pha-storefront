import type { DeliveryMethod } from "@/types/checkout";

// Mirrors pha-dashboard's ORDER_TRACKING_STAGE.
export type OrderStage =
  | "awaiting_payment"
  | "received"
  | "preparing"
  | "on_hold"
  | "ready"
  | "courier_booked"
  | "dispatched"
  | "delivered"
  | "collected"
  | "cancelled"
  | "refunded";

export interface ShipmentScan {
  description: string | null;
  location: string | null;
  occurred_at: string | null;
}

export interface Shipment {
  // "transdirect" has scans; "carrier" is a number the store typed in.
  source: "transdirect" | "carrier";
  carrier: string | null;
  tracking_number: string | null;
  // Null when we don't know this courier's tracking page.
  url: string | null;
  headline: string | null;
  summary: string | null;
  events: ShipmentScan[];
  checked_at: string | null;
}

export interface TrackedOrder {
  order_number: string;
  ordered_at: string;
  // The store also delivers locally, which checkout never offers.
  delivery_method: DeliveryMethod | "local_delivery";
  stage: OrderStage;
  items: { name: string; quantity: number }[];
  shipment: Shipment | null;
}

export interface TrackOrderInput {
  order_number: string;
  email: string;
}
