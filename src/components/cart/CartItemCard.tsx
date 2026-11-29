import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { useCart } from "@/hooks/useCart";
import { formatCurrency } from "@/utils/currency";
import type { CartItem } from "@/store/cartSlice";
import { formatProductTitle } from "@/utils/productTitle";

export function CartItemCard({ item }: { item: CartItem }) {
  const title = formatProductTitle(item.title);
  const { setQuantity, removeFromCart } = useCart();
  const lineTotal = item.price * item.quantity;

  return (
    <div className="group flex gap-4 rounded-lg border border-border bg-bg p-4 transition-colors hover:border-accent sm:gap-5 sm:p-5">
      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md bg-bg-2 sm:h-28 sm:w-28">
        <img src={item.img} alt={title} className="h-full w-full object-cover" loading="lazy" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {item.category && (
              <p className="font-display text-sm font-semibold uppercase tracking-wide text-accent">{item.category}</p>
            )}
            <h3 className="mt-0.5 truncate font-display text-lg font-bold text-fg">{title}</h3>
            {item.meta && <p className="mt-1 text-xs text-fg-muted">{item.meta}</p>}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => removeFromCart(item.id)}
            className="h-9 w-9 shrink-0 text-fg-muted hover:bg-danger/10 hover:text-danger"
            aria-label={`Remove ${title}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
          <QuantityStepper
            value={item.quantity}
            onChange={(q) => setQuantity(item.id, q)}
            max={item.maxQuantity ?? undefined}
          />
          <div className="text-right">
            <div className="font-display text-2xl font-bold text-fg">{formatCurrency(lineTotal)}</div>
            {item.shippingNote && <div className="text-xs text-fg-muted">{item.shippingNote}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
