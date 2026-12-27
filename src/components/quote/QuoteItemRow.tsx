import { Link } from "react-router-dom";
import { Package, Undo2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";
import { formatCents, quoteLineTotal } from "@/utils/quote";
import type { QuoteItem } from "@/types/quote";

interface QuoteItemRowProps {
  item: QuoteItem;
  kept: boolean;
  // Omitted once the quotation can't be changed any more.
  onToggle?: () => void;
}

/** One quoted part; crossing it off keeps it visible so it can come back. */
export function QuoteItemRow({ item, kept, onToggle }: QuoteItemRowProps) {
  const details = [item.sku, `Qty ${item.quantity}`, item.quantity > 1 && `${formatCents(item.unit_price)} each`].filter(Boolean).join(" · ");
  const nameClass = cn("font-display text-lg leading-snug font-bold text-fg", !kept && "line-through");

  return (
    <li className="flex items-start gap-4 py-5">
      <div className={cn("flex min-w-0 flex-1 gap-4", !kept && "opacity-50")}>
        {item.image ? (
          <img src={item.image} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-md border border-border object-cover sm:h-20 sm:w-20" />
        ) : (
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md bg-bg-2 text-fg-muted sm:h-20 sm:w-20">
            <Package className="h-6 w-6" />
          </span>
        )}
        <div className="min-w-0 flex-1 sm:flex sm:justify-between sm:gap-4">
          <div className="min-w-0">
            {item.product_slug ? (
              <Link to={`/product/${item.product_slug}`} className={cn(nameClass, "transition-colors hover:text-accent")}>
                {item.name}
              </Link>
            ) : (
              <span className={nameClass}>{item.name}</span>
            )}
            <p className="mt-1 text-sm text-fg-muted">{details}</p>
            {item.note && <p className="mt-1 text-sm text-fg-muted">{item.note}</p>}
          </div>
          <div className="mt-2 shrink-0 sm:mt-0 sm:text-right">
            <p className="font-display text-lg font-bold text-fg tabular-nums">{formatCents(quoteLineTotal(item))}</p>
            {item.discount_amount > 0 && <p className="text-sm text-ok">{formatCents(item.discount_amount)} off</p>}
          </div>
        </div>
      </div>
      {onToggle && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onToggle}
          title={kept ? "Remove" : "Add back"}
          aria-label={`${kept ? "Remove" : "Add back"} ${item.name}`}
          className="shrink-0 text-fg-muted hover:text-fg"
        >
          {kept ? <X className="h-4 w-4" /> : <Undo2 className="h-4 w-4" />}
        </Button>
      )}
    </li>
  );
}
