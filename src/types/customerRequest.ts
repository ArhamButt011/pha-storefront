// Part requests, stock alerts and returns, mirroring pha-dashboard's API.

export interface RequestedVehicle {
  make: string;
  model: string;
  year: string;
  rego: string;
  vin: string;
}

export interface PartRequestInput {
  name: string;
  email: string;
  phone?: string;
  vehicle: RequestedVehicle;
  part: string;
  message?: string;
  // What they searched for before asking.
  search?: string;
}

export interface StockAlertInput {
  product_id: string;
  email: string;
}

export type ReturnType = "return" | "warranty";
export type ReturnReason = "does_not_fit" | "not_needed" | "wrong_item" | "damaged" | "faulty" | "other";

export interface ReturnLookupInput {
  order_number: string;
  email: string;
}

export interface ReturnableItem {
  order_item_id: string;
  name: string;
  sku: string | null;
  quantity: number;
}

export interface ReturnableOrder {
  order_number: string;
  ordered_at: string;
  items: ReturnableItem[];
}

export interface ReturnRequestInput extends ReturnLookupInput {
  type: ReturnType;
  reason: ReturnReason;
  message?: string;
  items: { order_item_id: string; quantity: number }[];
}
