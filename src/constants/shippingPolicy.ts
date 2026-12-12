import { HANDLING_DAYS, TRANSIT_DAYS } from "@/constants/policies";

export const SHIPPING_POLICY_SECTIONS = [
  {
    title: "Shipping & Delivery",
    points: [
      "We deliver Australia-wide to both residential and business addresses.",
      `All orders are dispatched within ${HANDLING_DAYS.min}–${HANDLING_DAYS.max} business days of receiving your order.`,
      "Shipping costs are calculated at checkout based on your delivery postcode and the items in your order.",
      "Once your order has been dispatched, you will receive an email with tracking details and updates.",
      `Most orders arrive within ${TRANSIT_DAYS.min}–${TRANSIT_DAYS.max} business days after dispatch.`,
    ],
  },
  {
    title: "Click & Collect",
    points: [
      "Prefer to collect your order? Simply select Pick Up at checkout and collect it directly from our store.",
      "We will email you once your order is ready for collection, usually within 1–2 business days.",
      "Please wait for our confirmation email before visiting the store.",
      "Some items may be available for in-store pickup only and cannot be shipped.",
    ],
  },
] as const;
