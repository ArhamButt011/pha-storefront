import { memo } from "react";
import { FilterWidget } from "@/components/products/FilterWidget";
import { Select } from "@/components/ui/select";
import { useVehicle } from "@/context/VehicleContext";
import { useVehicleOptions } from "@/hooks/useVehicleOptions";
import type { SelectedVehicle } from "@/types/vehicle";

const FIELD_CLASS = "flex flex-col gap-1.5";
const LABEL_CLASS = "font-display text-xs font-semibold tracking-wide text-fg-muted uppercase";

const EMPTY: SelectedVehicle = { make: "", model: "", model_code: "", year_from: "", year_to: "" };

/** Shop sidebar Make → Model → Code → Year filter, kept in the URL. */
export const VehicleFilter = memo(function VehicleFilter() {
  const { vehicle, setVehicle } = useVehicle();
  const current = vehicle ?? EMPTY;
  const { make, model, model_code, year_from } = current;
  const { makeOptions, modelOptions, modelCodeOptions, yearOptions } = useVehicleOptions(make, model, model_code);

  // Each level clears the ones below it, as in the home finder.
  const apply = (patch: Partial<SelectedVehicle>) => setVehicle({ ...current, ...patch });

  return (
    <FilterWidget title="Vehicle">
      <div className="space-y-3">
        <label className={FIELD_CLASS}>
          <span className={LABEL_CLASS}>Make</span>
          <Select
            value={make}
            onValueChange={(v) => apply({ make: v, model: "", model_code: "", year_from: "", year_to: "" })}
            placeholder="Select make"
            options={makeOptions}
            isClearable
          />
        </label>
        <label className={FIELD_CLASS}>
          <span className={LABEL_CLASS}>Model</span>
          <Select
            value={model}
            onValueChange={(v) => apply({ model: v, model_code: "", year_from: "", year_to: "" })}
            placeholder={make ? "Select model" : "Select make first"}
            disabled={!make}
            options={modelOptions}
            isClearable
          />
        </label>
        <label className={FIELD_CLASS}>
          <span className={LABEL_CLASS}>Model code</span>
          <Select
            value={model_code}
            onValueChange={(v) => apply({ model_code: v, year_from: "", year_to: "" })}
            placeholder={model ? "Select code" : "Select model first"}
            disabled={!model}
            options={modelCodeOptions}
            isClearable
          />
        </label>
        <label className={FIELD_CLASS}>
          <span className={LABEL_CLASS}>Year</span>
          <Select
            value={year_from}
            // One year: the shop matches it against each part's fitment range.
            onValueChange={(v) => apply({ year_from: v, year_to: v })}
            placeholder={model_code ? "Select year" : "Select code first"}
            disabled={!model_code}
            options={yearOptions}
            isSearchable={false}
            isClearable
          />
        </label>
      </div>
    </FilterWidget>
  );
});
