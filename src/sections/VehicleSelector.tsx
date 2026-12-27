import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { HeaderSearchBar } from "@/components/search/HeaderSearchBar";
import { Select } from "@/components/ui/select";
import { Tabs } from "@/components/ui/tabs";
import { cn } from "@/utils/cn";
import { Button } from "@/components/ui/button";
import { useVehicle } from "@/context/VehicleContext";
import { useVehicleOptions } from "@/hooks/useVehicleOptions";
import { SUPPORT_PHONE, SUPPORT_PHONE_DISPLAY } from "@/constants/contact";
import { FINDER_TABS, type FinderMode } from "@/constants/home";
import type { SelectedVehicle } from "@/types/vehicle";

const FIELD_CLASS = "flex flex-col gap-1.5";
const LABEL_CLASS = "font-display text-sm font-semibold tracking-wide text-fg uppercase";

const EMPTY: SelectedVehicle = {
  make: "",
  model: "",
  model_code: "",
  year_from: "",
  year_to: "",
};

interface VehicleSelectorProps {
  // Inside the hero: no overlap offset or outer container.
  embedded?: boolean;
}

export function VehicleSelector({ embedded = false }: VehicleSelectorProps) {
  const { vehicle } = useVehicle();
  const navigate = useNavigate();
  const [mode, setMode] = useState<FinderMode>("vehicle");

  const [draft, setDraft] = useState<SelectedVehicle>(vehicle ?? EMPTY);

  useEffect(() => {
    setDraft(vehicle ?? EMPTY);
  }, [vehicle]);

  const { make, model, model_code, year_from } = draft;

  const { makeOptions, modelOptions, modelCodeOptions, yearOptions } = useVehicleOptions(make, model, model_code);

  function update(patch: Partial<SelectedVehicle>) {
    setDraft((prev) => ({ ...prev, ...patch }));
  }

  function handleMakeChange(nextMake: string) {
    update({ make: nextMake, model: "", model_code: "", year_from: "", year_to: "" });
  }

  function handleModelChange(nextModel: string) {
    update({ model: nextModel, model_code: "", year_from: "", year_to: "" });
  }

  function handleModelCodeChange(nextModelCode: string) {
    update({ model_code: nextModelCode, year_from: "", year_to: "" });
  }

  // One year: the shop matches it against each part's fitment range.
  function handleYearChange(nextYear: string) {
    update({ year_from: nextYear, year_to: nextYear });
  }

  function handleFindParts() {
    const params = new URLSearchParams();
    if (draft.make) {
      params.set("make", draft.make);
      if (draft.model) params.set("model", draft.model);
      if (draft.model_code) params.set("model_code", draft.model_code);
      if (draft.year_from) params.set("year_from", draft.year_from);
      if (draft.year_to) params.set("year_to", draft.year_to);
    }
    navigate(draft.make ? `/shop?${params.toString()}` : "/shop");
  }

  return (
    <section
      id="vehicle-selector"
      aria-label="Find your part"
      className={cn("relative z-20", !embedded && "mx-auto -mt-28 max-w-site px-4 sm:px-6 lg:px-8")}
    >
      <div className="overflow-hidden rounded-lg bg-bg shadow-card">
        <Tabs options={FINDER_TABS} value={mode} onValueChange={(v) => setMode(v as FinderMode)} className="border-l-0" />
        <div className="p-4 sm:p-6">
          {mode === "vehicle" ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] lg:items-end">
              <label className={FIELD_CLASS}>
                <span className={LABEL_CLASS}>Make</span>
                <Select value={make} onValueChange={handleMakeChange} placeholder="Select make" options={makeOptions} />
              </label>
              <label className={FIELD_CLASS}>
                <span className={LABEL_CLASS}>Model</span>
                <Select
                  value={model}
                  onValueChange={handleModelChange}
                  placeholder={make ? "Select model" : "Select make first"}
                  disabled={!make}
                  options={modelOptions}
                />
              </label>
              <label className={FIELD_CLASS}>
                <span className={LABEL_CLASS}>Model code</span>
                <Select
                  value={model_code}
                  onValueChange={handleModelCodeChange}
                  placeholder={model ? "Select code" : "Select model first"}
                  disabled={!model}
                  options={modelCodeOptions}
                />
              </label>
              <label className={FIELD_CLASS}>
                <span className={LABEL_CLASS}>Year</span>
                <Select
                  value={year_from}
                  onValueChange={handleYearChange}
                  placeholder={model_code ? "Select year" : "Select code first"}
                  disabled={!model_code}
                  options={yearOptions}
                  isSearchable={false}
                />
              </label>
              <Button className="h-12 sm:col-span-2 lg:col-span-1" onClick={handleFindParts}>
                <Search className="h-5 w-5" />
                Find Parts
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <span className={LABEL_CLASS}>Part name, part number or vehicle</span>
              <HeaderSearchBar className="w-full" />
            </div>
          )}
          <p className="mt-4 text-sm text-fg-muted">
            Not sure what fits? Call{" "}
            <a href={`tel:${SUPPORT_PHONE}`} className="font-semibold text-fg hover:text-accent">
              {SUPPORT_PHONE_DISPLAY}
            </a>{" "}
            and we'll confirm the right part before you order.
          </p>
        </div>
      </div>
    </section>
  );
}
