import { Truck, RotateCcw, CreditCard, Store } from "lucide-react";
import { formatCurrency } from "@/utils/currency";
import { CALCULATED_SHIPPING_LABEL, PICKUP_ONLY_LABEL, SHIPPING_METHOD } from "@/constants/shipping";
import { PICKUP_LOCATION } from "@/constants/checkout";
import type { ShippingMethod } from "@/types/apiProduct";

export interface ShippingReturnsPaymentsProps {
  shippingCost?: number | null;
  shippingMethod?: ShippingMethod;
}

const RETURNS_TEXT = "30-day returns accepted on unused parts in original packaging.";
const PAYMENTS_TEXT = "Secure checkout via Stripe — major cards, Afterpay and Zip Pay accepted.";

// Marketplace-style postage block, limited to facts this store can verify.
export function ShippingReturnsPayments({ shippingCost, shippingMethod }: ShippingReturnsPaymentsProps) {
  const calculated = shippingMethod === SHIPPING_METHOD.CALCULATED;
  const postage =
    shippingMethod === SHIPPING_METHOD.PICKUP
      ? { icon: Store, label: "Pickup", value: PICKUP_ONLY_LABEL, detail: `Collect from ${PICKUP_LOCATION.address}` }
      : {
          icon: Truck,
          label: "Postage",
          value: calculated ? CALCULATED_SHIPPING_LABEL : shippingCost ? formatCurrency(shippingCost) : "Free Shipping",
          detail: calculated ? "Courier rate for your postcode, shown before you pay." : "Fast dispatch from our Melbourne HQ",
        };
  const rows = [
    postage,
    {
      icon: RotateCcw,
      label: "Returns",
      value: "30-day returns",
      detail: RETURNS_TEXT,
    },
    {
      icon: CreditCard,
      label: "Payments",
      value: "Cards, Afterpay & Zip Pay",
      detail: PAYMENTS_TEXT,
    },
  ];

  return (
    <div className="mt-8 rounded-lg bg-bg-2 p-6 text-sm">
      <h2 className="font-display text-lg font-bold tracking-wide text-fg uppercase">
        Postage, Returns &amp; Payments
      </h2>
      <div className="mt-5 space-y-5">
        {rows.map((row) => (
          <div key={row.label} className="flex gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-accent text-accent-fg">
              <row.icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-display text-base font-bold text-fg">{row.label}:</span>
                <span className="text-fg">{row.value}</span>
              </div>
              <p className="mt-0.5 text-fg-muted">{row.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
