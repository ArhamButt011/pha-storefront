import { memo } from "react";
import { CarFront, RotateCcw } from "lucide-react";
import { FilterWidget } from "@/components/products/FilterWidget";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import type { StockFilterValue } from "@/constants/shopFilters";

export interface FacetOption {
  id: string;
  name: string;
  count: number;
}

const STOCK_OPTIONS: { value: StockFilterValue; label: string }[] = [
  { value: "in_stock", label: "In Stock" },
  { value: "out_of_stock", label: "Out of Stock" },
];

export interface FilterSidebarProps {
  partTypes: FacetOption[];
  selectedPartTypeIds: string[];
  onTogglePartType: (id: string) => void;
  priceMin: string;
  priceMax: string;
  onPriceMinChange: (value: string) => void;
  onPriceMaxChange: (value: string) => void;
  stock: StockFilterValue | null;
  onStockChange: (value: StockFilterValue | null) => void;
  onClearAll: () => void;
  vehicleFitmentLabel?: string;
}

const OPTION_ROW =
  "flex cursor-pointer items-center justify-between gap-2 text-sm text-fg-muted transition-colors hover:text-fg";

// Memoised: the page re-renders per price keystroke with these props unchanged.
export const FilterSidebar = memo(function FilterSidebar({
  partTypes,
  selectedPartTypeIds,
  onTogglePartType,
  priceMin,
  priceMax,
  onPriceMinChange,
  onPriceMaxChange,
  stock,
  onStockChange,
  onClearAll,
  vehicleFitmentLabel,
}: FilterSidebarProps) {
  return (
    <aside className="w-full shrink-0 space-y-6 lg:w-72">
      {vehicleFitmentLabel && (
        <FilterWidget title="Vehicle Fitment">
          <div className="flex items-center gap-2.5 rounded-sm bg-ink px-4 py-3 text-sm font-semibold text-ink-fg">
            <CarFront className="h-4 w-4 shrink-0 text-accent" />
            Filtered for {vehicleFitmentLabel}
          </div>
        </FilterWidget>
      )}

      {partTypes.length > 0 && (
        <FilterWidget title="Part Type">
          <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
            {partTypes.map((t) => (
              <label key={t.id} className={OPTION_ROW}>
                <span className="flex items-center gap-2.5">
                  <Checkbox
                    checked={selectedPartTypeIds.includes(t.id)}
                    onChange={() => onTogglePartType(t.id)}
                    className="bg-bg"
                  />
                  {t.name}
                </span>
                <span className="rounded-sm bg-bg px-2 py-0.5 font-display text-xs font-semibold text-fg-muted">
                  {t.count}
                </span>
              </label>
            ))}
          </div>
        </FilterWidget>
      )}

      <FilterWidget title="Price Range">
        <div className="flex items-center gap-2">
          <Input
            type="number"
            inputMode="numeric"
            placeholder="A$ Min"
            value={priceMin}
            onChange={(e) => onPriceMinChange(e.target.value)}
            className="px-3 py-2.5"
          />
          <span className="shrink-0 font-display text-sm font-semibold text-fg-muted uppercase">to</span>
          <Input
            type="number"
            inputMode="numeric"
            placeholder="A$ Max"
            value={priceMax}
            onChange={(e) => onPriceMaxChange(e.target.value)}
            className="px-3 py-2.5"
          />
        </div>
      </FilterWidget>

      <FilterWidget title="Stock">
        <div className="space-y-3">
          {STOCK_OPTIONS.map((opt) => (
            <label key={opt.value} className={OPTION_ROW}>
              <span className="flex items-center gap-2.5">
                <Checkbox
                  checked={stock === opt.value}
                  onChange={() => onStockChange(stock === opt.value ? null : opt.value)}
                  className="bg-bg"
                />
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </FilterWidget>

      <Button variant="dark" className="w-full" onClick={onClearAll}>
        <RotateCcw className="h-4 w-4" />
        Clear All Filters
      </Button>
    </aside>
  );
});
