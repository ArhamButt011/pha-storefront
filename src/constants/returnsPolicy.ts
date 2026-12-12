import { RETURN_WINDOW_DAYS } from "@/constants/policies";

export const RETURNS_POLICY_POINTS = [
  `Returns are accepted within ${RETURN_WINDOW_DAYS} days of purchase.`,
  "Items must be unused, in their original condition, and include all original packaging.",
  "Once your return has been received and inspected, approved refunds will be processed within 3–5 business days using the original payment method.",
  "Contact us before returning so we can assist.",
] as const;
