import { useState } from "react";
import { PartRequestModal } from "@/components/part-request/PartRequestModal";
import { TrackOrderHint } from "@/components/order-tracking/TrackOrderHint";
import { Button } from "@/components/ui/button";
import { useVehicle } from "@/context/VehicleContext";
import { cn } from "@/utils/cn";

interface PartRequestPromptProps {
  search: string;
  // Nothing was found, so this stands in for the results.
  empty?: boolean;
  className?: string;
}

/** Offers to find a part the shop didn't show. */
export function PartRequestPrompt({ search, empty, className }: PartRequestPromptProps) {
  const { vehicle } = useVehicle();
  const [open, setOpen] = useState(false);

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-5 rounded-lg bg-bg-2 px-6 text-center",
        empty ? "py-16" : "py-6 sm:flex-row sm:justify-between sm:text-left",
        className,
      )}
    >
      <div>
        <p className="font-display text-xl font-bold text-fg">{empty ? "No parts match your search" : "Can't see the part you need?"}</p>
        <p className="mt-1 text-fg-muted">
          {empty ? "Try fewer filters, or tell us what you need and we'll look for it." : "Tell us what you need and we'll look for it."}
        </p>
        {empty && <TrackOrderHint search={search} />}
      </div>
      <Button type="button" size="sm" className="shrink-0" onClick={() => setOpen(true)}>
        Request a part
      </Button>
      {open && <PartRequestModal onClose={() => setOpen(false)} vehicle={vehicle} search={search} />}
    </div>
  );
}
