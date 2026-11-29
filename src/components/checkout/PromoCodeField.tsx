import { Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckoutPanel } from "@/components/checkout/CheckoutPanel";
import { CheckoutField } from "@/components/checkout/CheckoutField";
import { PromoCodeStatus } from "@/components/checkout/PromoCodeStatus";
import type { DiscountQuoteState } from "@/types/checkout";

interface PromoCodeFieldProps {
  value: string;
  onChange: (value: string) => void;
  // The server's verdict for the current cart and code.
  quote: DiscountQuoteState;
  // Promoted sale code, offered as a one-tap "Apply" tip.
  suggestedCode?: string | null;
}

export function PromoCodeField({ value, onChange, quote, suggestedCode }: PromoCodeFieldProps) {
  return (
    <CheckoutPanel icon={Tag} title="Promo Code">
      <CheckoutField label="Have a code?" htmlFor="promo-code">
        <Input
          id="promo-code"
          value={value}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          placeholder="Enter a code"
          className="font-mono uppercase"
          autoComplete="off"
        />
      </CheckoutField>
      <div className="mt-2 min-h-5 text-xs">
        <PromoCodeStatus value={value} quote={quote} />
      </div>
      {suggestedCode && value.trim().toUpperCase() !== suggestedCode ? (
        <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-dashed border-accent bg-accent/5 px-4 py-3 text-sm">
          <span className="text-fg-muted">
            Have this code? <span className="font-mono font-bold text-fg">{suggestedCode}</span>
          </span>
          <Button type="button" size="sm" variant="dark" onClick={() => onChange(suggestedCode)}>
            Apply
          </Button>
        </div>
      ) : null}
    </CheckoutPanel>
  );
}
