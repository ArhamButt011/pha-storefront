import { Check, Copy, ExternalLink } from "lucide-react";
import { ShipmentScans } from "@/components/order-tracking/ShipmentScans";
import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import type { Shipment } from "@/types/orderTracking";

/** The courier, its number, any scans and where to see more. */
export function ShipmentDetails({ shipment }: { shipment: Shipment }) {
  const { copied, copy } = useCopyToClipboard();
  const { source, carrier, tracking_number: number, url, summary, events, checked_at: checkedAt } = shipment;

  return (
    <section className="space-y-5 border-t border-border pt-6">
      <dl className="grid gap-5 sm:grid-cols-2">
        <div>
          <dt className="text-sm text-fg-muted">Courier</dt>
          <dd className="mt-1 font-semibold text-fg">{carrier}</dd>
        </div>
        {number && (
          <div>
            <dt className="text-sm text-fg-muted">Tracking number</dt>
            <dd className="mt-1 flex items-center gap-2 font-semibold text-fg">
              <span className="min-w-0 break-all">{number}</span>
              <Button type="button" variant="ghost" size="icon" className="h-8 w-8 shrink-0" aria-label={copied ? "Copied" : "Copy tracking number"} onClick={() => copy(number)}>
                {copied ? <Check className="h-4 w-4 text-ok" /> : <Copy className="h-4 w-4" />}
              </Button>
            </dd>
          </div>
        )}
      </dl>
      {summary && <p className="text-fg-muted">{summary}</p>}
      {events.length > 0 && <ShipmentScans scans={events} checkedAt={checkedAt} />}
      {url ? (
        <Button asChild variant="outline" size="sm" className="w-full sm:w-auto">
          <a href={url} target="_blank" rel="noreferrer">
            {source === "transdirect" ? "See it on Transdirect" : `Track with ${carrier}`}
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      ) : (
        <p className="text-fg-muted">Use this number on {carrier}'s website to see where your parcel is.</p>
      )}
    </section>
  );
}
