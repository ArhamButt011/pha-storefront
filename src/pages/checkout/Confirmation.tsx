import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Truck, Phone, Loader2, AlertTriangle, XCircle } from "lucide-react";
// import { CheckoutHeader } from "@/components/checkout/CheckoutHeader";
import { PageBanner } from "@/components/common/PageBanner";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { CheckoutStatusMessage } from "@/components/checkout/CheckoutStatusMessage";
import { Eyebrow } from "@/components/common/Eyebrow";
import { OrderConfirmedHero } from "@/components/checkout/confirmation/OrderConfirmedHero";
import { WhatsNextCard } from "@/components/checkout/confirmation/WhatsNextCard";
import { ReturnsPromiseCard } from "@/components/checkout/confirmation/ReturnsPromiseCard";
import { ConfirmationSummaryLinks } from "@/components/checkout/confirmation/ConfirmationSummaryLinks";
import { Button } from "@/components/ui/button";
import { getOrder } from "@/lib/api/orders";
import { trackPurchase } from "@/lib/analytics";
import { guestOrderQuery } from "@/lib/guestOrderAccess";
import { useGuestOrderRef } from "@/hooks/useGuestOrderRef";
import { ApiError } from "@/lib/api/client";
import { clearCart } from "@/store/cartSlice";
import { resetCheckout } from "@/store/checkoutSlice";
import type { AppDispatch } from "@/store/store";
import { WHATS_NEXT_ITEMS } from "@/constants/checkout";
import type { ApiOrder } from "@/types/order";

const WHATS_NEXT_ICONS = [Truck, Phone];
const POLL_INTERVAL_MS = 2500;
const POLL_TIMEOUT_MS = 30_000;
const RETURNS_CARD_IMG = "/images/home/warehouse-dispatch.webp";

type Phase = "loading" | "polling" | "ready" | "timeout" | "cancelled" | "declined" | "error";

export function OrderConfirmation() {
  // URL is the source of truth: a 3DS redirect wipes non-persisted state.
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch<AppDispatch>();
  const { orderId, token, ready } = useGuestOrderRef();
  // Stripe sets this when Afterpay/Zip/3DS redirects back; "failed" = no charge.
  const redirectStatus = searchParams.get("redirect_status");

  const [order, setOrderState] = useState<ApiOrder | null>(null);
  const [phase, setPhase] = useState<Phase>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const clearedRef = useRef(false);

  useEffect(() => {
    if (!ready) return;
    if (orderId && token && redirectStatus === "failed") {
      setPhase("declined");
      return;
    }
    if (!orderId || !token) {
      setPhase("error");
      setErrorMessage("Missing order reference — this link looks incomplete.");
      return;
    }

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const startedAt = Date.now();

    async function poll() {
      try {
        const res = await getOrder(orderId!, token!);
        if (cancelled) return;
        setOrderState(res.data);

        if (res.data.status === "paid" || res.data.status === "fulfilled" || res.data.status === "partially_refunded" || res.data.status === "refunded") {
          setPhase("ready");
          return;
        }
        if (res.data.status === "cancelled") {
          setPhase("cancelled");
          return;
        }
        // Still pending_payment — the webhook may not have landed yet.
        if (Date.now() - startedAt > POLL_TIMEOUT_MS) {
          setPhase("timeout");
          return;
        }
        setPhase("polling");
        timer = setTimeout(poll, POLL_INTERVAL_MS);
      } catch (err) {
        if (cancelled) return;

        // Only a bad id/token is fatal; transient errors keep polling.
        if (err instanceof ApiError && err.status === 404) {
          setPhase("error");
          setErrorMessage(err.message || "Could not load your order.");
          return;
        }

        if (Date.now() - startedAt > POLL_TIMEOUT_MS) {
          setPhase("timeout");
          return;
        }
        setPhase("polling");
        timer = setTimeout(poll, POLL_INTERVAL_MS);
      }
    }

    poll();

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [orderId, token, ready, redirectStatus]);

  useEffect(() => {
    if (phase === "ready" && !clearedRef.current) {
      clearedRef.current = true;
      dispatch(clearCart());
      dispatch(resetCheckout());
      if (order) trackPurchase(order);
    }
  }, [phase, dispatch, order]);

  const banner = (title: string, crumb: string) => (
    <PageBanner title={title} breadcrumbs={[{ label: "Cart", href: "/cart" }, { label: crumb }]} image={PAGE_BANNER_IMAGES.checkout} />
  );

  if (phase === "loading" || phase === "polling") {
    return (
      <div className="min-h-screen bg-bg">
        {/* <CheckoutHeader showReturnToCart={false} /> */}
        {banner("Checkout", "Confirmation")}
        <main className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
          <CheckoutStatusMessage icon={Loader2} spin title="Confirming your payment…">
            This usually takes just a few seconds. Please don't close this page.
          </CheckoutStatusMessage>
        </main>
      </div>
    );
  }

  if (phase === "timeout") {
    return (
      <div className="min-h-screen bg-bg">
        {/* <CheckoutHeader showReturnToCart={false} /> */}
        {banner("Checkout", "Confirmation")}
        <main className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
          <CheckoutStatusMessage
            icon={AlertTriangle}
            title="Still confirming your payment"
            actions={
              <Button variant="outline" asChild>
                <Link to="/shop">Continue Shopping</Link>
              </Button>
            }
          >
            This is taking longer than expected. You'll receive an email confirmation once it's done — no need to pay
            again. If you don't hear back soon, contact us with order reference{" "}
            <span className="font-semibold text-fg">#{order?.order_number ?? "—"}</span>.
          </CheckoutStatusMessage>
        </main>
      </div>
    );
  }

  if (phase === "declined" && orderId && token) {
    return (
      <div className="min-h-screen bg-bg">
        {banner("Payment Declined", "Payment")}
        <main className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
          <CheckoutStatusMessage
            icon={XCircle}
            tone="danger"
            title="Payment wasn't approved"
            actions={
              <>
                <Button asChild>
                  <Link to={`/checkout/payment?${guestOrderQuery(orderId, token)}`}>Try Again</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/cart">Return to Cart</Link>
                </Button>
              </>
            }
          >
            Your payment was declined or cancelled, so you haven't been charged. You can try again or choose a
            different payment method.
          </CheckoutStatusMessage>
        </main>
      </div>
    );
  }

  if (phase === "cancelled") {
    return (
      <div className="min-h-screen bg-bg">
        {/* <CheckoutHeader showReturnToCart={false} /> */}
        {banner("Order Cancelled", "Confirmation")}
        <main className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
          <CheckoutStatusMessage
            icon={XCircle}
            tone="danger"
            title="This order was cancelled"
            actions={
              <Button asChild>
                <Link to="/cart">Return to Cart</Link>
              </Button>
            }
          >
            Order #{order?.order_number ?? "—"} was cancelled before payment completed. Please return to your cart
            to place a new order.
          </CheckoutStatusMessage>
        </main>
      </div>
    );
  }

  if (phase === "error") {
    return (
      <div className="min-h-screen bg-bg">
        {/* <CheckoutHeader showReturnToCart={false} /> */}
        {banner("Checkout", "Confirmation")}
        <main className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
          <CheckoutStatusMessage
            icon={AlertTriangle}
            tone="danger"
            title="Couldn't load your order"
            actions={
              <Button variant="outline" asChild>
                <Link to="/shop">Continue Shopping</Link>
              </Button>
            }
          >
            {errorMessage}
          </CheckoutStatusMessage>
        </main>
      </div>
    );
  }

  // phase === "ready"
  if (!order) return null;

  return (
    <div className="min-h-screen bg-bg">
      {/* <CheckoutHeader showReturnToCart={false} /> */}
      {banner("Order Confirmed", "Confirmation")}

      <main className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="min-w-0">
            <OrderConfirmedHero orderReference={order.order_number} />

            {order.has_stock_issue && (
              <div className="mt-6 flex items-start gap-3 rounded-sm border-l-4 border-accent bg-accent/10 p-4 text-sm text-fg">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <p>
                  One or more items in this order may be delayed due to a stock discrepancy — our team has been
                  notified and will be in touch if anything changes with your shipment.
                </p>
              </div>
            )}

            <Eyebrow className="mt-14">After checkout</Eyebrow>
            <h2 className="mt-2 mb-6 font-display text-3xl font-bold text-fg">What's Next</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {WHATS_NEXT_ITEMS.map((item, i) => (
                <WhatsNextCard key={item.title} item={item} icon={WHATS_NEXT_ICONS[i]} />
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link to={`/checkout/invoice?${token ? guestOrderQuery(order._id, token) : `order_id=${order._id}`}`}>
                  View Order Status
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/shop">Continue Shopping</Link>
              </Button>
            </div>
          </div>

          <div className="min-w-0 space-y-6 lg:sticky lg:top-28 lg:self-start">
            <ConfirmationSummaryLinks />
            <ReturnsPromiseCard img={RETURNS_CARD_IMG} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default OrderConfirmation;
