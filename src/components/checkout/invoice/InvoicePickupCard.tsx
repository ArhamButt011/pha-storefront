import { PICKUP_LOCATION } from "@/constants/checkout";

export function InvoicePickupCard({ customerName }: { customerName: string }) {
  return (
    <div className="rounded-lg border border-border border-t-4 border-t-accent bg-bg p-6 sm:col-span-2">
      <p className="font-display text-sm font-semibold uppercase tracking-wide text-accent">Collection</p>
      <div className="mt-2 text-sm leading-relaxed text-fg">
        <p className="font-display text-lg font-bold">{customerName}</p>
        <p className="text-fg-muted">{PICKUP_LOCATION.name}</p>
        <p className="text-fg-muted">{PICKUP_LOCATION.address}</p>
      </div>
    </div>
  );
}
