import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
// import { CheckoutHeader } from "@/components/checkout/CheckoutHeader";
import { PageBanner } from "@/components/common/PageBanner";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { CheckoutStepper } from "@/components/checkout/CheckoutStepper";
import { FitmentGuaranteeBanner } from "@/components/checkout/FitmentGuaranteeBanner";
import { ShippingForm } from "@/components/checkout/ShippingForm";
import { CheckoutOrderSummary } from "@/components/checkout/CheckoutOrderSummary";
import { PromoCodeField } from "@/components/checkout/PromoCodeField";
import { CheckoutErrorSummary } from "@/components/checkout/CheckoutErrorSummary";
import { getShippingErrors } from "@/utils/checkoutValidation";
import { useStorefrontContent } from "@/context/StorefrontContentContext";
import { useDiscountQuote } from "@/hooks/useDiscountQuote";
import { quotedDiscountLine } from "@/utils/discountQuote";
import { checkoutShippingTotal } from "@/utils/shipping";
import { useCart } from "@/hooks/useCart";
import { useCheckoutCapture } from "@/hooks/useCheckoutCapture";
import { useHasRehydrated } from "@/hooks/useHasRehydrated";
import { useShippingQuote } from "@/hooks/useShippingQuote";
import { useVehicle } from "@/context/VehicleContext";
import { createOrder } from "@/lib/api/orders";
import { guestOrderQuery, saveGuestToken } from "@/lib/guestOrderAccess";
import { setOrder } from "@/store/checkoutSlice";
import { hasPickupOnly } from "@/utils/shipping";
import type { AppDispatch } from "@/store/store";
import type { AddressFields, ShippingDetails } from "@/types/checkout";

const EMPTY_ADDRESS: AddressFields = { address: "", suburb: "", state: "VIC", postcode: "" };

const INITIAL_SHIPPING: ShippingDetails = {
  fullName: "",
  email: "",
  phone: "",
  deliveryMethod: "delivery",
  shippingAddress: { ...EMPTY_ADDRESS },
  addressType: "residential",
  billingSameAsShipping: true,
  billingAddress: { ...EMPTY_ADDRESS },
  marketingOptIn: false,
};

export function CheckoutShipping() {
  const { items, totalPrice } = useCart();
  const { vehicle } = useVehicle();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [shippingState, setShipping] = useState<ShippingDetails>(INITIAL_SHIPPING);
  // A pickup-only part forces collection, whatever was picked before.
  const pickupOnly = hasPickupOnly(items);
  const shipping: ShippingDetails = pickupOnly ? { ...shippingState, deliveryMethod: "pickup" } : shippingState;
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Errors only show after the first attempt, then update as fields change.
  const [attempted, setAttempted] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const { flash_sale: sale } = useStorefrontContent();
  // Never pre-filled: a code only applies when the shopper enters it.
  const [promoCode, setPromoCode] = useState("");
  const appliedCode = promoCode.trim().toUpperCase();
  useCheckoutCapture({
    email: shipping.email,
    fullName: shipping.fullName,
    marketingOptIn: shipping.marketingOptIn,
    items,
  });
  // Before redux-persist rehydrates, an empty cart may not really be empty.
  const hasRehydrated = useHasRehydrated();
  const shippingQuote = useShippingQuote(items, shipping.shippingAddress, shipping.addressType, shipping.deliveryMethod);
  const shippingCents = Math.round(checkoutShippingTotal(items, shipping.deliveryMethod, shippingQuote) * 100);
  const discountQuote = useDiscountQuote({ items, code: promoCode, shippingCents, email: shipping.email });

  useEffect(() => {
    if (!hasRehydrated) return;
    if (items.length === 0) navigate("/cart", { replace: true });
  }, [hasRehydrated, items.length, navigate]);

  if (!hasRehydrated || items.length === 0) return null;

  const fieldErrors = attempted ? getShippingErrors(shipping) : {};

  function showErrorsAtTop() {
    // Next frame, so the summary exists before it is scrolled to.
    requestAnimationFrame(() => {
      summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      summaryRef.current?.focus({ preventScroll: true });
    });
  }

  const vehicleLabel = vehicle?.make
    ? [vehicle.make, vehicle.model, vehicle.model_code].filter(Boolean).join(" ")
    : undefined;

  function updateShipping(patch: Partial<ShippingDetails>) {
    setShipping((prev) => ({ ...prev, ...patch }));
  }

  async function handleContinue() {
    setAttempted(true);
    if (Object.keys(getShippingErrors(shipping)).length) {
      setError(null);
      showErrorsAtTop();
      return;
    }

    if (appliedCode && discountQuote.status === "error") {
      setError("Fix or remove the promo code before continuing.");
      showErrorsAtTop();
      return;
    }

    setSubmitting(true);
    setError(null);

    const isPickup = shipping.deliveryMethod === "pickup";

    try {
      // Only ids and quantities, the server re-derives every price.
      const res = await createOrder({
        items: items.map((item) => ({ product: item.id, quantity: item.quantity })),
        customer: {
          name: shipping.fullName,
          email: shipping.email,
          phone: shipping.phone,
        },
        delivery_method: shipping.deliveryMethod,
        ...(appliedCode ? { promo_code: appliedCode } : {}),
        marketing_opt_in: shipping.marketingOptIn,
        // The backend rejects address fields on pickup, even as null.
        ...(isPickup
          ? {}
          : {
              shipping_address: { ...shipping.shippingAddress, address_type: shipping.addressType },
              billing_address: shipping.billingSameAsShipping ? null : shipping.billingAddress,
            }),
      });

      const order = res.data;
      dispatch(
        setOrder({
          orderId: order._id,
          guestToken: order.guest_access_token,
          orderNumber: order.order_number,
        }),
      );

      saveGuestToken(order._id, order.guest_access_token);
      navigate(`/checkout/payment?${guestOrderQuery(order._id, order.guest_access_token)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not place your order. Please try again.");
      setSubmitting(false);
      showErrorsAtTop();
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* <CheckoutHeader /> */}
      <PageBanner title="Checkout" breadcrumbs={[{ label: "Cart", href: "/cart" }, { label: "Shipping" }]} image={PAGE_BANNER_IMAGES.checkout} />

      <main className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
        <CheckoutStepper currentStep={1} />

        {vehicleLabel && (
          <div className="mt-12">
            <FitmentGuaranteeBanner vehicleLabel={vehicleLabel} />
          </div>
        )}

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_400px]">
          <div className="min-w-0 space-y-6">
            <CheckoutErrorSummary ref={summaryRef} errors={fieldErrors} message={error} />
            <ShippingForm values={shipping} onChange={updateShipping} pickupOnly={pickupOnly} errors={fieldErrors} />
            <div>
              <PromoCodeField value={promoCode} onChange={setPromoCode} quote={discountQuote} suggestedCode={sale?.code} />
            </div>
          </div>
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <CheckoutOrderSummary
              items={items}
              subtotal={totalPrice}
              vehicleMake={vehicle?.make}
              deliveryMethod={shipping.deliveryMethod}
              shippingQuote={shippingQuote}
              onContinue={handleContinue}
              submitting={submitting}
              discount={quotedDiscountLine(discountQuote)}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default CheckoutShipping;
