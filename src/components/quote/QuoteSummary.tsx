import type { ReactNode } from "react";
import { SummaryRow } from "@/components/cart/SummaryRow";
import { formatCents } from "@/utils/quote";

interface QuoteSummaryProps {
  // Cents.
  subtotal: number;
  shipping: number;
  total: number;
  // Their own price, once they have made an offer.
  offer: number | null;
  // The store said yes, so their price is the one to pay.
  offerAgreed: boolean;
  children?: ReactNode;
}

/** Totals for the parts still wanted, with the answer buttons below. */
export function QuoteSummary({ subtotal, shipping, total, offer, offerAgreed, children }: QuoteSummaryProps) {
  const agreed = offerAgreed && offer !== null;
  return (
    <div className="rounded-lg bg-ink p-6 text-ink-fg sm:p-8">
      <h2 className="border-b border-ink-border pb-4 font-display text-2xl font-bold">Summary</h2>
      <div className="mt-5 space-y-3">
        <SummaryRow tone="ink" label="Parts">{formatCents(subtotal)}</SummaryRow>
        {shipping > 0 && <SummaryRow tone="ink" label="Shipping">{formatCents(shipping)}</SummaryRow>}
        {agreed && <SummaryRow tone="ink" label="Quoted price">{formatCents(total)}</SummaryRow>}
        {offer !== null && !agreed && <SummaryRow tone="ink" label="Your offer">{formatCents(offer)}</SummaryRow>}
      </div>
      <div className="mt-5 border-t border-ink-border pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-display text-lg font-semibold tracking-wide uppercase">{agreed ? "Agreed price" : "Total"}</span>
          <span className="font-display text-3xl font-bold text-accent tabular-nums">{formatCents(agreed ? offer : total)}</span>
        </div>
        <p className="mt-1 text-right text-xs text-ink-muted">AUD, including GST</p>
      </div>
      {children}
    </div>
  );
}
