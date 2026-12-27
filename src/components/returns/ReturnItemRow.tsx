import { useId } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import type { ReturnableItem } from "@/types/customerRequest";

interface ReturnItemRowProps {
  item: ReturnableItem;
  // 0 while the item isn't being returned.
  quantity: number;
  onChange: (quantity: number) => void;
}

/** One bought part, ticked when it's going back. */
export function ReturnItemRow({ item, quantity, onChange }: ReturnItemRowProps) {
  const id = useId();
  const details = [item.sku, `Bought ${item.quantity}`].filter(Boolean).join(" · ");

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
      <label htmlFor={id} className="flex min-w-0 flex-1 cursor-pointer items-start gap-3">
        <span className="pt-1">
          <Checkbox id={id} checked={quantity > 0} onChange={(e) => onChange(e.target.checked ? item.quantity : 0)} />
        </span>
        <span className="min-w-0">
          <span className="block font-semibold text-fg">{item.name}</span>
          <span className="block text-sm text-fg-muted">{details}</span>
        </span>
      </label>
      {quantity > 0 && item.quantity > 1 && <QuantityStepper value={quantity} max={item.quantity} onChange={onChange} />}
    </li>
  );
}
