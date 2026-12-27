// Limits and choices for part requests and returns, matching the API.

import type { ReturnReason, ReturnType } from "@/types/customerRequest";

export const RETURNS_PATH = "/returns";

export const REQUEST_LIMITS = { text: 100, part: 300, message: 2000, search: 200 } as const;

export const RETURN_TYPE_OPTIONS: { value: ReturnType; label: string }[] = [
  { value: "return", label: "Return an item" },
  { value: "warranty", label: "Make a warranty claim" },
];

export const RETURN_REASON_OPTIONS: { value: ReturnReason; label: string }[] = [
  { value: "does_not_fit", label: "It doesn't fit my vehicle" },
  { value: "not_needed", label: "I no longer need it" },
  { value: "wrong_item", label: "I received the wrong item" },
  { value: "damaged", label: "It arrived damaged" },
  { value: "faulty", label: "It's faulty" },
  { value: "other", label: "Something else" },
];
