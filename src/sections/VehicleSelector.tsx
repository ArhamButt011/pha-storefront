import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { HeaderSearchBar } from "@/components/search/HeaderSearchBar";
import { Select } from "@/components/ui/select";
import { Tabs } from "@/components/ui/tabs";
import { cn } from "@/utils/cn";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useVehicle, type SelectedVehicle } from "@/context/VehicleContext";
import {
  getVehicleMakes,
  getVehicleModels,
  getVehicleModelCodes,
  getVehicleYears,
} from "@/lib/api/vehicle-model";
import { SUPPORT_PHONE, SUPPORT_PHONE_DISPLAY } from "@/constants/contact";
import { FINDER_TABS, type FinderMode } from "@/constants/home";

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

  const [makes, setMakes] = useState<string[]>([]);
  const [models, setModels] = useState<string[]>([]);
  const [modelCodes, setModelCodes] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await getVehicleMakes();
        if (!cancelled) setMakes(res.data);
      } catch (err) {
        console.error(err);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!make) { setModels([]); return; }
    let cancelled = false;
    async function load() {
      try {
        const res = await getVehicleModels(make);
        if (!cancelled) setModels(res.data);
      } catch (err) {
        if (!cancelled) setModels([]);
        console.error(err);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [make]);

  useEffect(() => {
    if (!make || !model) { setModelCodes([]); return; }
    let cancelled = false;
    async function load() {
      try {
        const res = await getVehicleModelCodes(make, model);
        if (!cancelled) setModelCodes(res.data);
      } catch (err) {
        if (!cancelled) setModelCodes([]);
        console.error(err);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [make, model]);

  // Stable references so the memoised <Select> skips unrelated re-renders.
  const makeOptions = useMemo(
    () => makes.map((m) => ({ value: m, label: m })),
    [makes],
  );
  const modelOptions = useMemo(
    () => models.map((m) => ({ value: m, label: m })),
    [models],
  );
  const modelCodeOptions = useMemo(
    () => modelCodes.map((c) => ({ value: c, label: c })),
    [modelCodes],
  );

  function update(patch: Partial<SelectedVehicle>) {
    setDraft((prev) => ({ ...prev, ...patch }));
  }

  function handleMakeChange(nextMake: string) {
    update({ make: nextMake, model: "", model_code: "", year_from: "", year_to: "" });
  }

  function handleModelChange(nextModel: string) {
    update({ model: nextModel, model_code: "", year_from: "", year_to: "" });
  }

  async function handleModelCodeChange(nextModelCode: string) {
    update({ model_code: nextModelCode, year_from: "", year_to: "" });
    try {
      const res = await getVehicleYears(make, model, nextModelCode);
      update({
        model_code: nextModelCode,
        year_from: String(res.data.year_from),
        year_to: res.data.year_to != null ? String(res.data.year_to) : "",
      });
    } catch (err) {
      console.error(err);
    }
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
        <div className="p-5 sm:p-6">
          {mode === "vehicle" ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] lg:items-end">
              <label className={FIELD_CLASS}>
                <span className={LABEL_CLASS}>Make</span>
                <Select value={make} onValueChange={handleMakeChange} placeholder="Select make" options={makeOptions} />
              </label>
              <label className={FIELD_CLASS}>
                <span className={LABEL_CLASS}>Model</span>
                <Select value={model} onValueChange={handleModelChange} placeholder="Select model" disabled={!make} options={modelOptions} />
              </label>
              <label className={FIELD_CLASS}>
                <span className={LABEL_CLASS}>Model code</span>
                <Select
                  value={model_code}
                  onValueChange={handleModelCodeChange}
                  placeholder="Select code"
                  disabled={!model}
                  options={modelCodeOptions}
                />
              </label>
              <label className={FIELD_CLASS}>
                <span className={LABEL_CLASS}>Year</span>
                <Input
                  type="number"
                  min="1900"
                  max="2100"
                  value={year_from}
                  onChange={(e) => update({ year_from: e.target.value })}
                  placeholder="e.g. 2018"
                  className="py-2.5"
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
