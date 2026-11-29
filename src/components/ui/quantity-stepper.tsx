import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export function QuantityStepper({ value, onChange, min = 1, max = 99 }: QuantityStepperProps) {
  return (
    <div className="flex shrink-0 items-center gap-1 rounded-full border border-border bg-bg p-1">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="h-9 w-9 hover:bg-accent hover:text-accent-fg"
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus className="h-4 w-4" />
      </Button>
      <span className="w-8 text-center font-display text-lg font-bold text-fg tabular-nums">{value}</span>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => onChange(Math.min(max, value + 1))}
        className="h-9 w-9 hover:bg-accent hover:text-accent-fg"
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}
