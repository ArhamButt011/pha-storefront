import { Link } from "react-router-dom";
import { ShoppingCart, ShieldCheck, Truck, FileText, ChevronRight } from "lucide-react";

export function ConfirmationSummaryLinks() {
  return (
    <div className="rounded-lg bg-ink p-6 text-ink-fg">
      <h3 className="font-display text-2xl font-bold">Checkout Summary</h3>
      <p className="font-display text-sm font-semibold uppercase tracking-wide text-accent">Order Placed</p>

      <div className="mt-5 space-y-1 border-t border-ink-border pt-4">
        <div className="flex items-center gap-3 rounded-sm bg-accent px-3 py-2.5 font-display font-semibold uppercase tracking-wide text-accent-fg">
          <ShoppingCart className="h-4 w-4 shrink-0" />
          Order Summary
        </div>
        <div className="flex items-center gap-3 px-3 py-2.5 text-sm text-ink-muted">
          <ShieldCheck className="h-4 w-4 shrink-0 text-accent" />
          30-Day Returns
        </div>
        <div className="flex items-center gap-3 px-3 py-2.5 text-sm text-ink-muted">
          <Truck className="h-4 w-4 shrink-0 text-accent" />
          Australia-Wide Delivery
        </div>
        <Link
          to="/checkout/invoice"
          className="flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-ink-muted transition-colors hover:bg-ink-3 hover:text-ink-fg"
        >
          <FileText className="h-4 w-4 shrink-0 text-accent" />
          <span className="flex-1">Tax Invoice</span>
          <ChevronRight className="h-4 w-4 shrink-0" />
        </Link>
      </div>
    </div>
  );
}
