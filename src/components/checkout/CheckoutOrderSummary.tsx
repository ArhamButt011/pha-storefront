import { ArrowRight, ShieldCheck, BadgeCheck, Headphones, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SummaryRow } from "@/components/cart/SummaryRow";
import { TRUST_BADGES } from "@/constants/checkout";
import { formatCurrency } from "@/utils/currency";
import { checkoutShippingTotal, hasCalculatedShipping } from "@/utils/shipping";
import type { CartItem } from "@/store/cartSlice";
import type { DeliveryMethod, ShippingQuoteState } from "@/types/checkout";
import { formatProductTitle } from "@/utils/productTitle";

const BADGE_ICONS = [ShieldCheck, BadgeCheck, Headphones];

interface CheckoutOrderSummaryProps {
  items: CartItem[];
  subtotal: number;
  vehicleMake?: string;
  deliveryMethod?: DeliveryMethod;
  /** Live quote for the entered address, wins over the cart's flat rates */
  shippingQuote?: ShippingQuoteState;
  onContinue?: () => void;
  submitting?: boolean;
  disabled?: boolean;
  /** The server-quoted discount line, in dollars, omitted when none. */
  discount?: { label: string; amount: number } | null;
}

export function CheckoutOrderSummary({
  items,
  subtotal,
  vehicleMake,
  deliveryMethod = "delivery",
  shippingQuote = { status: "idle" },
  onContinue,
  submitting = false,
  disabled = false,
  discount = null,
}: CheckoutOrderSummaryProps) {
  const isPickup = deliveryMethod === "pickup";
  const quoted = shippingQuote.status === "ready" ? shippingQuote : null;
  const shipping = checkoutShippingTotal(items, deliveryMethod, shippingQuote);
  // No price yet for courier-rated lines, so the order can't be placed.
  const awaitingQuote = !isPickup && !quoted && hasCalculatedShipping(items);
  const total = subtotal + shipping - (discount?.amount ?? 0);
  const shippingLabel = isPickup ? "Pickup" : quoted?.courier ? `Shipping (${quoted.courier})` : "Shipping (Express)";
  const pendingText =
    shippingQuote.status === "loading" ? "Calculating…" : shippingQuote.status === "error" ? "Unavailable" : "Enter postcode";

  return (
    <div className="rounded-lg bg-ink p-6 text-ink-fg sm:p-8">
      <h2 className="border-b border-ink-border pb-4 font-display text-2xl font-bold">Order Summary</h2>

      <div className="mt-5 space-y-4">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-3">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md bg-ink-2">
              <img src={item.img} alt={formatProductTitle(item.title)} className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display font-bold">{formatProductTitle(item.title)}</p>
              {item.meta && <p className="truncate text-xs text-ink-muted">{item.meta}</p>}
              <p className="text-xs text-ink-muted">Qty: {item.quantity}</p>
            </div>
            <p className="shrink-0 font-display font-bold">{formatCurrency(item.price * item.quantity)}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 space-y-3 border-t border-ink-border pt-5">
        <SummaryRow tone="ink" label="Subtotal">{formatCurrency(subtotal)}</SummaryRow>
        <SummaryRow tone="ink" label={shippingLabel}>
          {awaitingQuote ? (
            <span className="text-ink-muted">{pendingText}</span>
          ) : (
            <span className={shipping > 0 ? undefined : "text-ok"}>{shipping > 0 ? formatCurrency(shipping) : "Free"}</span>
          )}
        </SummaryRow>
        {discount && (
          <SummaryRow tone="ink" label={discount.label}>
            <span className="text-ok">−{formatCurrency(discount.amount)}</span>
          </SummaryRow>
        )}
        {awaitingQuote && shippingQuote.status === "needs_address" && (
          <p className="text-xs text-ink-muted">Enter your postcode and suburb to see the courier price.</p>
        )}
        {!isPickup && shippingQuote.status === "error" && (
          <p role="alert" className="text-xs text-danger">
            {shippingQuote.message}
          </p>
        )}
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-3 border-t border-ink-border pt-5">
        <span className="font-display text-lg font-semibold uppercase tracking-wide">
          {awaitingQuote ? "Total (excl. shipping)" : "Total"}
        </span>
        <span className="font-display text-3xl font-bold text-accent">{formatCurrency(total)}</span>
      </div>

      <Button size="lg" className="mt-6 w-full" onClick={onContinue} disabled={disabled || submitting || awaitingQuote}>
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Placing Order…
          </>
        ) : (
          <>
            Continue to Payment
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>

      <div className="mt-6 divide-y divide-ink-border border-t border-ink-border">
        {TRUST_BADGES.map((badge, i) => {
          const Icon = BADGE_ICONS[i];
          const description = badge.description.replace("{make} ", vehicleMake ? `${vehicleMake} ` : "");
          return (
            <div key={badge.title} className="flex items-center gap-3 py-4 last:pb-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-ink-3 text-accent">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display font-bold">{badge.title}</p>
                <p className="text-xs text-ink-muted">{description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
