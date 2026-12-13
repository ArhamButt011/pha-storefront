import { useEffect, useRef } from "react";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { captureCheckout } from "@/lib/api/checkoutRecovery";
import { CHECKOUT_CAPTURE_DEBOUNCE_MS } from "@/constants/cart";
import { EMAIL_PATTERN } from "@/utils/checkoutValidation";
import type { CartItem } from "@/store/cartSlice";
import type { CheckoutCapturePayload } from "@/types/checkoutRecovery";

interface CaptureInput {
  email: string;
  fullName: string;
  marketingOptIn: boolean;
  items: CartItem[];
}

/** Saves an opted-in checkout so a cart reminder can follow if they leave. */
export function useCheckoutCapture({ email, fullName, marketingOptIn, items }: CaptureInput) {
  const payload: CheckoutCapturePayload = {
    email: email.trim().toLowerCase(),
    first_name: fullName.trim().split(/\s+/)[0] ?? "",
    marketing_opt_in: marketingOptIn,
    items: items.map((i) => ({ product: i.id, quantity: i.quantity })),
  };
  // A string, so the debounce and the effect compare by value.
  const settled = useDebouncedValue(JSON.stringify(payload), CHECKOUT_CAPTURE_DEBOUNCE_MS);
  const lastSent = useRef<string | null>(null);
  // Emails saved with consent, so unticking the box can delete them.
  const consented = useRef(new Set<string>());

  useEffect(() => {
    if (settled === lastSent.current) return;
    const next = JSON.parse(settled) as CheckoutCapturePayload;
    if (!EMAIL_PATTERN.test(next.email) || !next.items.length) return;
    if (!next.marketing_opt_in && !consented.current.has(next.email)) return;
    lastSent.current = settled;
    if (next.marketing_opt_in) consented.current.add(next.email);
    else consented.current.delete(next.email);
    captureCheckout(next).catch(() => {
      // Best effort: a missed save only means no reminder email.
    });
  }, [settled]);
}
