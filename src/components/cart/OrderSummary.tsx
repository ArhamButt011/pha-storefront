import { Lock, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SummaryRow } from "@/components/cart/SummaryRow";
import { formatCurrency } from "@/utils/currency";
import { CALCULATED_SHIPPING_LABEL } from "@/constants/shipping";

interface OrderSummaryProps {
  subtotal: number;
  /** Flat-rate shipping total from the backend, 0 = free */
  shipping: number;
  /** Some lines are priced by courier quote, known only at checkout */
  hasCalculatedShipping?: boolean;
  onCheckout?: () => void;
  /** Automatic discount the server quoted for this cart, in dollars */
  discount?: { label: string; amount: number } | null;
}

export function OrderSummary({ subtotal, shipping, hasCalculatedShipping = false, onCheckout, discount = null }: OrderSummaryProps) {
  const total = subtotal + shipping - (discount?.amount ?? 0);

  return (
    <div className="rounded-lg bg-ink p-6 text-ink-fg sm:p-8">
      <h2 className="border-b border-ink-border pb-4 font-display text-2xl font-bold">Order Summary</h2>

      <div className="mt-5 space-y-3">
        <SummaryRow tone="ink" label="Subtotal">{formatCurrency(subtotal)}</SummaryRow>
        {discount && (
          <div className="flex items-center justify-between gap-3 rounded-sm bg-danger/15 px-3 py-2 text-sm">
            <span className="flex items-center gap-1.5 font-semibold text-danger">
              <Zap className="h-3.5 w-3.5 fill-current" />
              {discount.label}
            </span>
            <span className="font-bold text-danger">−{formatCurrency(discount.amount)}</span>
          </div>
        )}
        <SummaryRow tone="ink" label="Express Shipping">
          {hasCalculatedShipping ? (
            <span className="text-ink-muted">{CALCULATED_SHIPPING_LABEL}</span>
          ) : (
            <span className={shipping > 0 ? undefined : "text-ok"}>{shipping > 0 ? formatCurrency(shipping) : "Free"}</span>
          )}
        </SummaryRow>
      </div>

      <div className="mt-5 border-t border-ink-border pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-display text-lg font-semibold uppercase tracking-wide">
            {hasCalculatedShipping ? "Total (excl. shipping)" : "Total"}
          </span>
          <span className="font-display text-3xl font-bold text-accent">{formatCurrency(total)}</span>
        </div>
        <p className="mt-1 text-right text-xs text-ink-muted">AUD Dollars</p>
      </div>

      <Button size="lg" className="mt-6 w-full" onClick={onCheckout}>
        <Lock className="h-4 w-4" />
        Proceed to Checkout
      </Button>
{/* 
      <div className="mt-5 flex items-start gap-3 rounded-xl border border-accent/25 bg-accent/10 px-4 py-3">
        <Crown className="h-5 w-5 shrink-0 text-accent" />
        <p className="text-xs">
          <span className="font-bold text-accent">Elite Member Shipping Applied</span>{" "}
          <span className="text-fg-muted">
            You're saving {formatCurrency(MEMBER_SHIPPING_SAVINGS)} on priority freight with your Pro status.
          </span>
        </p>
      </div> */}

      <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
        <span>
          Secure 256-bit SSL encrypted checkout. All components include 12-month workshop warranty.
        </span>
      </p>
    </div>
  );
}
