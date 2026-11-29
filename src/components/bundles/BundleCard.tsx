import { Check, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrency as formatPrice } from "@/utils/currency";
import type { Bundle } from "@/data/bundles";

export function BundleCard({ bundle }: { bundle: Bundle }) {
  const saveAmount = bundle.oldPrice - bundle.price;

  return (
    <div className="product-card group flex flex-col overflow-hidden rounded-lg bg-bg">
      <div className="shine relative aspect-[4/3] overflow-hidden bg-bg-2">
        <img src={bundle.img} alt={bundle.title} className="card-img h-full w-full object-cover" loading="lazy" />
        <span className="absolute top-3 left-3 rounded-sm bg-accent px-2.5 py-1 font-display text-sm font-bold text-accent-fg uppercase">
          Save {formatPrice(saveAmount)}
        </span>
        <span className="absolute bottom-3 left-3 rounded-sm bg-scrim/70 px-2.5 py-1 font-display text-xs font-semibold tracking-wide text-on-media uppercase">
          Fitment: {bundle.fitmentLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col border-t-2 border-transparent p-5 transition-colors group-hover:border-accent">
        <h3 className="font-display text-xl leading-snug font-bold text-fg transition-colors group-hover:text-accent">
          {bundle.title}
        </h3>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {bundle.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-sm bg-bg-2 px-2 py-0.5 font-display text-xs font-semibold tracking-wide text-fg-muted uppercase"
            >
              {tag}
            </span>
          ))}
        </div>

        <ul className="mt-4 mb-5 space-y-2">
          {bundle.includes.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-fg-muted">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-5">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-fg">{formatPrice(bundle.price)}</span>
            <span className="text-sm text-fg-muted/60 line-through">{formatPrice(bundle.oldPrice)}</span>
          </div>
          <Button size="icon" aria-label="Add bundle to cart">
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
