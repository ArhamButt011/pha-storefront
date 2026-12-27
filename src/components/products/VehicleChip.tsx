import { CarFront, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useVehicle } from "@/context/VehicleContext";
import type { SelectedVehicle } from "@/types/vehicle";

export function VehicleChip({ vehicle }: { vehicle: SelectedVehicle }) {
  const { setVehicle } = useVehicle();
  const label = [vehicle.make, vehicle.model, vehicle.model_code, vehicle.year_from].filter(Boolean).join(" ");

  return (
    <div className="flex shrink-0 items-center gap-3 rounded-sm bg-ink py-1.5 pr-1.5 pl-3 text-ink-fg">
      <CarFront className="h-4 w-4 text-accent" />
      <div className="leading-tight">
        <div className="font-display text-xs font-semibold tracking-wide text-ink-muted uppercase">Your Vehicle</div>
        <div className="font-display text-sm font-bold">{label}</div>
      </div>
      {/* No edit action: SearchFiltersModal is disabled (see Layout.tsx). */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setVehicle(null)}
        className="h-7 w-7 text-ink-muted hover:bg-ink-3 hover:text-ink-fg"
        aria-label="Clear vehicle filter"
      >
        <X className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}
