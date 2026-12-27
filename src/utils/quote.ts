import { formatCurrency } from "@/utils/currency";
import type { CustomerQuote, QuoteItem } from "@/types/quote";

export const formatCents = (cents: number) => formatCurrency(cents / 100);

export const quoteLineTotal = (item: QuoteItem) => item.unit_price * item.quantity - item.discount_amount;

/** What the kept lines come to in cents, matching the server's sum. */
export function quoteTotals(quote: CustomerQuote, keptIds: string[]) {
  const subtotal = quote.items.filter((i) => keptIds.includes(i.item_id)).reduce((sum, i) => sum + quoteLineTotal(i), 0);
  return { subtotal, shipping: quote.shipping_cost, total: subtotal + quote.shipping_cost };
}

/** Why an offer can't be sent, or null; limits match the server's. */
export function offerProblem(offerCents: number, { shipping, total }: { shipping: number; total: number }): string | null {
  if (!Number.isFinite(offerCents) || offerCents <= 0) return "Enter the total you'd like to pay.";
  if (offerCents >= total) return `Enter less than the quoted ${formatCents(total)}, or accept the quotation instead.`;
  return offerCents <= shipping ? `Your offer needs to be more than the ${formatCents(shipping)} shipping.` : null;
}
