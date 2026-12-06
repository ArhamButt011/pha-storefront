import { useEffect, useMemo, useState } from "react";
import {
  getVehicleMakes,
  getVehicleModels,
  getVehicleModelCodes,
  getVehicleYears,
} from "@/lib/api/vehicle-model";
import type { SelectOption } from "@/components/ui/select";

interface YearRange {
  from: number;
  to: number;
}

export interface VehicleOptions {
  makeOptions: SelectOption[];
  modelOptions: SelectOption[];
  modelCodeOptions: SelectOption[];
  // Years the chosen code was built in, newest first; empty until a code is picked.
  yearOptions: SelectOption[];
}

const toOptions = (values: string[]): SelectOption[] => values.map((v) => ({ value: v, label: v }));

/**
 * Cascading option lists for a Make → Model → Model code → Year picker.
 * Each list loads once the level above it is chosen. `enabled` defers the
 * makes request (e.g. until a modal opens).
 */
export function useVehicleOptions(make: string, model: string, modelCode: string, enabled = true): VehicleOptions {
  const [makes, setMakes] = useState<string[]>([]);
  const [models, setModels] = useState<string[]>([]);
  const [modelCodes, setModelCodes] = useState<string[]>([]);
  const [yearRange, setYearRange] = useState<YearRange | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    getVehicleMakes()
      .then((res) => { if (!cancelled) setMakes(res.data); })
      .catch(console.error);
    return () => { cancelled = true; };
  }, [enabled]);

  useEffect(() => {
    setModels([]);
    if (!make) return;
    let cancelled = false;
    getVehicleModels(make)
      .then((res) => { if (!cancelled) setModels(res.data); })
      .catch(console.error);
    return () => { cancelled = true; };
  }, [make]);

  useEffect(() => {
    setModelCodes([]);
    if (!make || !model) return;
    let cancelled = false;
    getVehicleModelCodes(make, model)
      .then((res) => { if (!cancelled) setModelCodes(res.data); })
      .catch(console.error);
    return () => { cancelled = true; };
  }, [make, model]);

  useEffect(() => {
    setYearRange(null);
    if (!make || !model || !modelCode) return;
    let cancelled = false;
    getVehicleYears(make, model, modelCode)
      .then((res) => {
        if (cancelled) return;
        const from = Number(res.data.year_from);
        // Open-ended ranges run to the current year.
        const to = res.data.year_to != null ? Number(res.data.year_to) : new Date().getFullYear();
        if (Number.isFinite(from) && Number.isFinite(to)) setYearRange({ from, to: Math.max(from, to) });
      })
      .catch(console.error);
    return () => { cancelled = true; };
  }, [make, model, modelCode]);

  // Stable references so the memoised <Select> skips unrelated re-renders.
  const makeOptions = useMemo(() => toOptions(makes), [makes]);
  const modelOptions = useMemo(() => toOptions(models), [models]);
  const modelCodeOptions = useMemo(() => toOptions(modelCodes), [modelCodes]);
  const yearOptions = useMemo(() => {
    if (!yearRange) return [];
    const years: SelectOption[] = [];
    for (let y = yearRange.to; y >= yearRange.from; y--) years.push({ value: String(y), label: String(y) });
    return years;
  }, [yearRange]);

  return { makeOptions, modelOptions, modelCodeOptions, yearOptions };
}
