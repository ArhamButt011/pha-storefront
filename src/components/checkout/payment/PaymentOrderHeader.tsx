import { MapPin } from "lucide-react";
import { PICKUP_LOCATION } from "@/constants/checkout";
import type { DeliveryMethod } from "@/types/checkout";
import type { OrderAddressPayload } from "@/lib/api/orders";

interface PaymentOrderHeaderProps {
  customerName: string;
  orderNumber: string;
  deliveryMethod: DeliveryMethod;
  shippingAddress: OrderAddressPayload | null;
}

// Lets a shopper arriving cold from a payment link confirm it's their order.
export function PaymentOrderHeader({
  customerName,
  orderNumber,
  deliveryMethod,
  shippingAddress,
}: PaymentOrderHeaderProps) {
  const locationLine =
    deliveryMethod === "pickup"
      ? `${PICKUP_LOCATION.name} — ${PICKUP_LOCATION.address}`
      : shippingAddress
        ? `${shippingAddress.address}, ${shippingAddress.suburb} ${shippingAddress.state} ${shippingAddress.postcode}`
        : null;

  return (
    <div className="flex flex-wrap items-start justify-between gap-4 rounded-lg bg-ink p-6 text-ink-fg sm:p-8">
      <div className="min-w-0">
        <p className="font-display text-sm font-semibold uppercase tracking-wide text-accent">Paying for</p>
        <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">{customerName}</h2>
        {locationLine && (
          <p className="mt-2 flex items-start gap-2 text-sm text-ink-muted">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            {locationLine}
          </p>
        )}
      </div>
      <span className="rounded-sm bg-accent px-3 py-1.5 font-display text-sm font-bold uppercase tracking-wide text-accent-fg">
        Order #{orderNumber}
      </span>
    </div>
  );
}
