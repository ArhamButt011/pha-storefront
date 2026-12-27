import type { OrderStage, TrackedOrder } from "@/types/orderTracking";

export const TRACK_ORDER_PATH = "/track-order";
// Set by the links in order emails, so only the email is left to type.
export const TRACK_ORDER_PARAM = "order";

export const STAGE_TEXT: Record<OrderStage, { title: string; message: string }> = {
  awaiting_payment: { title: "Waiting for payment", message: "We'll start on your order once your payment comes through." },
  received: { title: "Order received", message: "We have your order and will start getting it ready." },
  preparing: { title: "Being prepared", message: "We're getting your order ready at our store." },
  on_hold: { title: "On hold", message: "We're sorting something out with your order. Contact us if you haven't heard from us." },
  ready: { title: "Ready to collect", message: "Your order is waiting at our store. Bring your order number with you." },
  courier_booked: { title: "Packed for the courier", message: "Your order is at our store, waiting for the courier to collect it." },
  dispatched: { title: "On its way", message: "Your order has been dispatched." },
  delivered: { title: "Delivered", message: "Your order has been delivered." },
  collected: { title: "Collected", message: "Your order has been picked up. Thanks for shopping with us." },
  cancelled: { title: "Cancelled", message: "This order was cancelled. Contact us if you didn't expect that." },
  refunded: { title: "Refunded", message: "This order was refunded." },
};

const DELIVERY_STEPS = ["Received", "Preparing", "On its way", "Delivered"];

export const TRACKING_STEPS: Record<TrackedOrder["delivery_method"], string[]> = {
  delivery: DELIVERY_STEPS,
  local_delivery: DELIVERY_STEPS,
  pickup: ["Received", "Preparing", "Ready", "Collected"],
};

// How far along the steps; stages left out aren't on the way to anything.
export const STAGE_STEP: Partial<Record<OrderStage, number>> = {
  received: 0,
  preparing: 1,
  courier_booked: 1,
  ready: 2,
  dispatched: 2,
  delivered: 3,
  collected: 3,
};
