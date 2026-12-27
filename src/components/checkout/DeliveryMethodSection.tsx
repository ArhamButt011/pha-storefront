import { Truck, Store, type LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";
import { Button } from "@/components/ui/button";
import { CheckoutPanel } from "@/components/checkout/CheckoutPanel";
import { DELIVERY_METHOD_OPTIONS } from "@/constants/checkout";
import type { DeliveryMethod } from "@/types/checkout";

interface DeliveryMethodSectionProps {
  value: DeliveryMethod;
  onChange: (method: DeliveryMethod) => void;
  // Cart holds an in-store pickup only product, so delivery isn't offered.
  pickupOnly?: boolean;
}

const ICONS: Record<DeliveryMethod, LucideIcon> = {
  delivery: Truck,
  pickup: Store,
};

export function DeliveryMethodSection({ value, onChange, pickupOnly }: DeliveryMethodSectionProps) {
  return (
    <CheckoutPanel icon={Truck} title="Shipping & Collection">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {DELIVERY_METHOD_OPTIONS.map((opt) => {
          const isSelected = value === opt.value;
          const disabled = pickupOnly && opt.value === "delivery";
          const Icon = ICONS[opt.value];
          return (
            // NOTE: raw button, ui/Button can't render a two-line option card.
            <Button
              variant="bare"
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              aria-pressed={isSelected}
              disabled={disabled}
              className={cn(
                "flex cursor-pointer items-start gap-4 rounded-lg border-2 p-4 text-left transition-colors",
                isSelected ? "border-accent bg-accent/10" : "border-border bg-bg-2 hover:border-accent/50",
                disabled && "cursor-not-allowed opacity-50 hover:border-border",
              )}
            >
              <span
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-md transition-colors",
                  isSelected ? "bg-accent text-accent-fg" : "bg-bg-3 text-fg-muted",
                )}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-display text-lg font-bold text-fg">{opt.label}</span>
                <span className="block text-sm text-fg-muted">{opt.description}</span>
              </span>
            </Button>
          );
        })}
      </div>
      {pickupOnly && (
        <p className="mt-4 text-sm text-fg-muted">
          Your cart includes a pickup-only item, so this order must be collected in store.
        </p>
      )}
    </CheckoutPanel>
  );
}
