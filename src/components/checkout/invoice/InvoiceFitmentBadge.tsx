import { ShieldCheck } from "lucide-react";

export function InvoiceFitmentBadge({ vehicleLabel }: { vehicleLabel: string }) {
  return (
    <div className="rounded-lg border border-border border-t-4 border-t-accent bg-bg p-6 text-center">
      <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-md bg-accent text-accent-fg">
        <ShieldCheck className="h-5 w-5" />
      </span>
      <p className="mt-3 font-display text-sm font-semibold uppercase tracking-wide text-accent">Fitment Guaranteed</p>
      <p className="mt-1.5 text-xs text-fg-muted">
        This order has been verified by our engineering team for compatibility with your {vehicleLabel}.
      </p>
    </div>
  );
}
