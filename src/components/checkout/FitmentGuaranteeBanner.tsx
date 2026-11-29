import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FitmentGuaranteeBanner({ vehicleLabel }: { vehicleLabel: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-ink px-5 py-4 text-ink-fg sm:px-6">
      <div className="flex items-center gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-accent text-accent-fg">
          <ShieldCheck className="h-5 w-5" />
        </span>
        <div>
          <p className="font-display text-lg font-bold uppercase tracking-wide text-accent">Your Vehicle</p>
          <p className="text-sm text-ink-muted">Shopping for: {vehicleLabel}</p>
        </div>
      </div>
      <Button asChild size="sm">
        <Link to="/#vehicle-selector">Change Vehicle</Link>
      </Button>
    </div>
  );
}
