import { useState } from "react";
import { CreditCard, Loader2, ShieldCheck } from "lucide-react";
import { PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import type { StripePaymentElementOptions } from "@stripe/stripe-js";
import { CheckoutPanel } from "@/components/checkout/CheckoutPanel";
import { Button } from "@/components/ui/button";
import { formatTransactionValue } from "@/lib/analytics";
import { guestOrderQuery, saveGuestToken } from "@/lib/guestOrderAccess";

// Each method its own row, so Link never hides the others behind a code.
const PAYMENT_ELEMENT_OPTIONS: StripePaymentElementOptions = {
  layout: { type: "accordion", defaultCollapsed: false, radios: "always", spacedAccordionItems: true },
};

interface PaymentFormProps {
  orderId: string;
  guestToken: string;
  orderNumber: string | null;
  // Optional: the order fetch is non-fatal, so it may not have loaded.
  totalCents: number | null;
}

/** Stripe payment fields and the Pay button; needs an Elements parent. */
export function PaymentForm({
  orderId,
  guestToken,
  orderNumber,
  totalCents,
}: PaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);
  const [cardError, setCardError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;

    setSubmitting(true);
    setCardError(null);

    // 3DS redirects away and back, so confirmation must boot from the URL.
    saveGuestToken(orderId, guestToken);
    // Client's revenue tracking reads transaction_value; set before payment.
    const extra = totalCents !== null ? { transaction_value: formatTransactionValue(totalCents) } : undefined;
    const returnUrl = new URL(
      `/checkout/confirmation?${guestOrderQuery(orderId, guestToken, extra)}`,
      window.location.origin,
    );

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: returnUrl.toString() },
    });

    // Only a non-redirecting failure lands here; resubmitting reuses the intent.
    if (error) {
      setCardError(error.message ?? "Payment failed — please check your card details and try again.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <CheckoutPanel icon={CreditCard} title="Payment">
        <PaymentElement options={PAYMENT_ELEMENT_OPTIONS} />

        {cardError && (
          <p role="alert" className="mt-4 rounded-sm border-l-4 border-danger bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
            {cardError}
          </p>
        )}

        <Button type="submit" size="lg" className="mt-6 w-full" disabled={!stripe || submitting}>
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Processing…
            </>
          ) : (
            "Pay Now"
          )}
        </Button>

        <p className="mt-4 flex items-center justify-center gap-2 text-xs text-fg-muted">
          <ShieldCheck className="h-3.5 w-3.5 text-accent" />
          Payments are securely processed by Stripe{orderNumber ? ` — order ${orderNumber}` : ""}
        </p>
      </CheckoutPanel>
    </form>
  );
}
