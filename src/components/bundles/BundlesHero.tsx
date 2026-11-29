import { SlidersHorizontal } from "lucide-react";
import { Eyebrow } from "@/components/common/Eyebrow";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { MAKES, MODELS_BY_MAKE } from "@/data/vehicles";

const VEHICLE_OPTIONS = MAKES.flatMap((make) => MODELS_BY_MAKE[make].map((model) => `${make} ${model}`));

interface BundlesHeroProps {
  vehicleValue: string;
  onVehicleChange: (value: string) => void;
  onFilter: () => void;
}

/** Ink intro band with the vehicle picker that narrows the bundle grid. */
export function BundlesHero({ vehicleValue, onVehicleChange, onFilter }: BundlesHeroProps) {
  return (
    <section className="relative overflow-hidden rounded-lg bg-ink p-6 sm:p-10">
      <div className="dot-grid absolute inset-y-0 right-0 w-1/3 opacity-60" />
      <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <Eyebrow>Pre-Configured Kits</Eyebrow>
          <h2 className="mt-3 font-display text-3xl leading-tight font-bold text-ink-fg sm:text-4xl">
            Engineered Efficiency
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-muted">
            Unlock maximum performance and value with our curated Popular Bundles. Expertly selected
            parts designed to work in perfect harmony, saving you time and money.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="space-y-2 sm:flex-1">
            <label className="font-display text-sm font-semibold tracking-wide text-ink-muted uppercase">
              Year/Make/Model
            </label>
            <Select
              value={vehicleValue}
              onValueChange={onVehicleChange}
              placeholder="Select Vehicle"
              options={VEHICLE_OPTIONS.map((v) => ({ value: v, label: v }))}
            />
          </div>
          <Button onClick={onFilter} className="shrink-0">
            <SlidersHorizontal className="h-4 w-4" />
            Filter Bundles
          </Button>
        </div>
      </div>
    </section>
  );
}
