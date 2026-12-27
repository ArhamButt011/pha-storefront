import { SUPPORT_PHONE } from "@/constants/contact";
import { TRACK_ORDER_PATH } from "@/constants/orderTracking";
import type { AddressType, DeliveryMethod } from "@/types/checkout";

export const CHECKOUT_STEPS = ["Shipping", "Payment", "Review"] as const;

export const AU_STATES = ["VIC", "NSW", "QLD", "WA", "SA", "TAS", "ACT", "NT"];

export interface DeliveryMethodOption {
  value: DeliveryMethod;
  label: string;
  description: string;
}

export const DELIVERY_METHOD_OPTIONS: DeliveryMethodOption[] = [
  { value: "delivery", label: "Delivery", description: "Ship to your address" },
  { value: "pickup", label: "Pick Up", description: "Collect in-store" },
];

export const ADDRESS_TYPE_OPTIONS: { value: AddressType; label: string }[] = [
  { value: "residential", label: "Residential" },
  { value: "business", label: "Business" },
];

export const PICKUP_LOCATION = {
  name: "Parts Hub Australia",
  address: "34 Killara Road, Campbellfield VIC 3061, Australia",
  note: "We'll email you once your order is ready for collection, usually within 1–2 business days.",
};

export interface TrustBadge {
  title: string;
  description: string;
}

/** "{make} " becomes the selected vehicle make plus a space, or nothing. */
export const TRUST_BADGES: TrustBadge[] = [
  { title: "Secure Checkout", description: "Card payments are encrypted and processed by Stripe" },
  { title: "30-Day Returns", description: "Unused parts in original packaging" },
  { title: "Fitment Help", description: "Call us to confirm the right part for your {make} vehicle" },
];

export interface WhatsNextItem {
  title: string;
  description: string;
  // A shop path, or "tel:" and "mailto:", which open as plain anchors.
  action?: { label: string; href: string };
}

export const WHATS_NEXT_ITEMS: WhatsNextItem[] = [
  {
    title: "Dispatch & Tracking",
    description: "Orders are dispatched within 1–2 business days. We'll email your tracking details as soon as it ships.",
    action: { label: "Track Order", href: TRACK_ORDER_PATH },
  },
  {
    title: "Need Help?",
    description: "Questions about fitment or your order? Our Melbourne team is a phone call away.",
    action: { label: "Call Us", href: `tel:${SUPPORT_PHONE}` },
  },
];

export const INVOICE_NOTE = "Keep this invoice for your records. Unused parts in original packaging can be returned within 30 days.";
