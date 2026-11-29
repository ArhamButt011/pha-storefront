import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { CreditCard, Loader2, ShieldCheck, AlertTriangle } from "lucide-react";
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import type { StripeElementsOptions, StripePaymentElementOptions } from "@stripe/stripe-js";
// import { CheckoutHeader } from "@/components/checkout/CheckoutHeader";
import { PageBanner } from "@/components/common/PageBanner";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { CheckoutStepper } from "@/components/checkout/CheckoutStepper";
import { CheckoutPanel } from "@/components/checkout/CheckoutPanel";
import { CheckoutStatusMessage } from "@/components/checkout/CheckoutStatusMessage";
import { PaymentOrderHeader } from "@/components/checkout/payment/PaymentOrderHeader";
import { Button } from "@/components/ui/button";
import { createPaymentIntent } from "@/lib/api/payments";
import { getOrder, type ApiOrder } from "@/lib/api/orders";
import { getStripe, stripeAppearance } from "@/lib/stripe";
import { formatTransactionValue } from "@/lib/analytics";
import { guestOrderQuery, saveGuestToken } from "@/lib/guestOrderAccess";
import { useGuestOrderRef } from "@/hooks/useGuestOrderRef";
import { setOrder } from "@/store/checkoutSlice";
import type { AppDispatch, RootState } from "@/store/store";

// Each method its own row, so Link never hides the others behind a code.
const PAYMENT_ELEMENT_OPTIONS: StripePaymentElementOptions = {
  layout: { type: "accordion", defaultCollapsed: false, radios: "always", spacedAccordionItems: true },
};

function PaymentForm({
  orderId,
  guestToken,
  orderNumber,
  totalCents,
}: {
  orderId: string;
  guestToken: string;
  orderNumber: string | null;
  // Optional: the order fetch is non-fatal, so it may not have loaded.
  totalCents: number | null;
}) {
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

export function CheckoutPayment() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { orderId: paramOrderId, token: paramGuestToken, ready: refReady } = useGuestOrderRef();
  const { orderId: sliceOrderId, guestToken: sliceGuestToken, orderNumber } = useSelector(
    (s: RootState) => s.checkout,
  );

  // Slice isn't persisted; URL params let a refresh resume the same payment.
  const orderId = sliceOrderId ?? paramOrderId;
  const guestToken = sliceGuestToken ?? paramGuestToken;

  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [publishableKey, setPublishableKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrderDetails] = useState<ApiOrder | null>(null);

  // Header-only fetch, kept apart so a failure here never blocks paying.
  useEffect(() => {
    if (!orderId || !guestToken) return;
    let cancelled = false;
    getOrder(orderId, guestToken)
      .then((res) => {
        if (!cancelled) setOrderDetails(res.data);
      })
      .catch(() => {
        /* non-fatal — the payment form still works without the header */
      });
    return () => {
      cancelled = true;
    };
  }, [orderId, guestToken]);

  useEffect(() => {
    // No order reference anywhere, so there is nothing to resume.
    if (!orderId || !guestToken) {
      if (!refReady) return;
      navigate("/checkout", { replace: true });
      return;
    }

    // Rehydrate the slice from the URL so the 3DS return_url can be built.
    if (!sliceOrderId || !sliceGuestToken) {
      dispatch(setOrder({ orderId, guestToken, orderNumber: orderNumber ?? "" }));
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    createPaymentIntent({ order_id: orderId, token: guestToken })
      .then((res) => {
        if (!cancelled) {
          setClientSecret(res.data.client_secret);
          setPublishableKey(res.data.stripe_publishable_key);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not start payment. Please try again.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [orderId, guestToken, sliceOrderId, sliceGuestToken, orderNumber, dispatch, navigate, refReady]);

  if (!orderId || !guestToken) return null;

  const options: StripeElementsOptions | undefined = clientSecret
    ? { clientSecret, appearance: stripeAppearance() }
    : undefined;

  return (
    <div className="min-h-screen bg-bg">
      {/* <CheckoutHeader /> */}

      <PageBanner title="Checkout" breadcrumbs={[{ label: "Cart", href: "/cart" }, { label: "Payment" }]} image={PAGE_BANNER_IMAGES.checkout} />

      <main className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
        <CheckoutStepper currentStep={2} />

        <div className="mx-auto mt-12 max-w-2xl space-y-6">
          {order && (
            <PaymentOrderHeader
              customerName={order.customer.name}
              orderNumber={order.order_number}
              deliveryMethod={order.delivery_method}
              shippingAddress={order.shipping_address}
            />
          )}

          {loading && (
            <CheckoutStatusMessage icon={Loader2} spin title="Preparing secure payment…" className="max-w-none" />
          )}

          {!loading && error && (
            <CheckoutStatusMessage
              icon={AlertTriangle}
              tone="danger"
              title="Couldn't start payment"
              className="max-w-none"
              actions={<Button onClick={() => window.location.reload()}>Try Again</Button>}
            >
              {error}
            </CheckoutStatusMessage>
          )}

          {!loading && !error && clientSecret && publishableKey && (
            <Elements stripe={getStripe(publishableKey)} options={options}>
              <PaymentForm
                orderId={orderId}
                guestToken={guestToken}
                orderNumber={orderNumber}
                totalCents={order?.total ?? null}
              />
            </Elements>
          )}
        </div>
      </main>
    </div>
  );
}

export default CheckoutPayment;
