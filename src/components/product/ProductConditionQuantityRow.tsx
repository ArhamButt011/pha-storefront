import { QuantityStepper } from "@/components/ui/quantity-stepper";
import type { StockStatus } from "@/data/products";

const LABEL = "w-24 shrink-0 font-display font-semibold tracking-wide text-fg-muted uppercase";

export interface ProductConditionQuantityRowProps {
  condition?: string;
  qty: number;
  onQtyChange: (value: number) => void;
  stockCount?: number | null;
  stockStatus: StockStatus;
}

// Exact count only for low stock, matching stockLabel(); else "In Stock".
export function ProductConditionQuantityRow({
  condition,
  qty,
  onQtyChange,
  stockCount,
  stockStatus,
}: ProductConditionQuantityRowProps) {
  const outOfStock = stockStatus === "out-of-stock";
  if (!condition && outOfStock) return null;

  return (
    <div className="mt-5 space-y-3 border-t border-border pt-5 text-sm">
      {condition && (
        <div className="flex items-center gap-2">
          <span className={LABEL}>Condition</span>
          <span className="font-semibold text-fg">{condition}</span>
        </div>
      )}
      {!outOfStock && (
        <div className="flex items-center gap-3">
          <span className={LABEL}>Quantity</span>
          <QuantityStepper value={qty} onChange={onQtyChange} max={stockCount ?? undefined} />
          <span className="text-sm text-fg-muted">
            {stockStatus === "limited" && stockCount ? `${stockCount} available` : "In Stock"}
          </span>
        </div>
      )}
    </div>
  );
}
