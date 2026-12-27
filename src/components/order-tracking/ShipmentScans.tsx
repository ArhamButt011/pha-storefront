import { formatDateTime } from "@/utils/format";
import type { ShipmentScan } from "@/types/orderTracking";

interface ShipmentScansProps {
  // Newest first.
  scans: ShipmentScan[];
  checkedAt: string | null;
}

/** Each time the courier scanned the parcel. */
export function ShipmentScans({ scans, checkedAt }: ShipmentScansProps) {
  return (
    <div>
      <ol className="divide-y divide-border border-y border-border">
        {scans.map((scan, i) => (
          <li key={`${scan.occurred_at}-${i}`} className="flex flex-col gap-x-6 py-3 sm:flex-row sm:justify-between">
            <span className={i === 0 ? "font-semibold text-fg" : "text-fg"}>
              {[scan.description, scan.location].filter(Boolean).join(", ")}
            </span>
            {scan.occurred_at && <time className="shrink-0 text-sm text-fg-muted">{formatDateTime(scan.occurred_at)}</time>}
          </li>
        ))}
      </ol>
      {checkedAt && <p className="mt-3 text-sm text-fg-muted">Last checked {formatDateTime(checkedAt)}</p>}
    </div>
  );
}
