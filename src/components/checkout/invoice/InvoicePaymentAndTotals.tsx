import { CreditCard } from "lucide-react";
import { SummaryRow } from "@/components/cart/SummaryRow";
import { INVOICE_NOTE } from "@/constants/checkout";
import { formatCurrency } from "@/utils/currency";
import type { DeliveryMethod } from "@/types/checkout";

interface InvoicePaymentAndTotalsProps {
  paymentMethod: { brand: string; last4: string };
  subtotal: number;
  taxAmount: number;
  shipping: number;
  total: number;
  deliveryMethod?: DeliveryMethod;
}

export function InvoicePaymentAndTotals({
  paymentMethod,
  subtotal,
  taxAmount,
  shipping,
  total,
  deliveryMethod = "delivery",
}: InvoicePaymentAndTotalsProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="rounded-lg border border-border bg-bg p-6">
        <p className="mb-4 font-display text-sm font-semibold uppercase tracking-wide text-accent">Payment Information</p>
        <div className="flex items-center gap-3 text-sm">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent text-accent-fg">
            <CreditCard className="h-5 w-5" />
          </span>
          <div>
            <p className="font-display text-base font-bold text-fg">{paymentMethod.brand} Ending in {paymentMethod.last4}</p>
            <p className="text-xs text-fg-muted">Processed via Secure Gateway</p>
          </div>
        </div>
        <p className="mt-5 border-l-4 border-accent pl-3 text-xs italic leading-relaxed text-fg-muted">"{INVOICE_NOTE}"</p>
      </div>

      <div className="rounded-lg border border-border bg-bg-2 p-6">
        <div className="space-y-3">
          <SummaryRow label="Subtotal">{formatCurrency(subtotal)}</SummaryRow>
          <SummaryRow label="GST Included">{formatCurrency(taxAmount)}</SummaryRow>
          <SummaryRow
            label={deliveryMethod === "pickup" ? "Pickup" : "Shipping (Express Premium)"}
            className="border-b border-border pb-3"
          >
            {formatCurrency(shipping)}
          </SummaryRow>
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-3">
          <span className="font-display text-lg font-semibold uppercase tracking-wide text-fg">Total Amount</span>
          <span className="font-display text-3xl font-bold text-fg">{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
}
