import { ShieldCheck } from "lucide-react";

export function FitmentBadge({ vehicleLabel }: { vehicleLabel: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg bg-ink px-4 py-3">
      <ShieldCheck className="h-5 w-5 shrink-0 text-accent" />
      <p className="text-sm">
        <span className="font-display font-bold tracking-wide text-accent uppercase">Guaranteed Fitment</span>{" "}
        <span className="text-ink-muted">Confirmed for your: {vehicleLabel}</span>
      </p>
    </div>
  );
}
