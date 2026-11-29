import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Zap } from "lucide-react";
import { cn } from "@/utils/cn";
import { useCart } from "@/hooks/useCart";
import { productToCartItem } from "@/utils/productToCartItem";
import { STOCK_DOT } from "@/constants/stock";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import type { Product } from "@/data/products";
import { useStorefrontContent } from "@/context/StorefrontContentContext";
import { isProductOnSale, promoThemeStyle, saleNote, salePrice } from "@/utils/flashSale";
import { formatCurrency } from "@/utils/currency";
import { formatProductTitle } from "@/utils/productTitle";

const BADGE_LABEL: Record<NonNullable<Product["badge"]>, string> = {
  "top-rated": "Top Rated",
  sale: "Sale",
};

const BADGE_CLASS: Record<NonNullable<Product["badge"]>, string> = {
  "top-rated": "bg-accent text-accent-fg",
  sale: "bg-danger text-danger-fg",
};

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const title = formatProductTitle(product.title);
  const navigate = useNavigate();
  const outOfStock = product.stock.status === "out-of-stock";
  const { flash_sale } = useStorefrontContent();
  const sale = flash_sale?.show_product_badges && isProductOnSale(product.categoryIds, flash_sale) ? flash_sale : null;
  const discounted = sale ? salePrice(product.price, sale) : null;
  const badge = sale ? promoThemeStyle(sale.badge_theme, sale.badge_bg_color, sale.badge_text_color) : null;

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (outOfStock) return;
    addToCart(productToCartItem(product));
  }

  function handleBuyNow(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (outOfStock) return;
    addToCart(productToCartItem(product));
    navigate("/checkout");
  }

  return (
    <Link to={`/product/${product.slug}`} className="product-card group flex flex-col overflow-hidden rounded-lg bg-bg">
      <div className="shine relative aspect-[4/3] overflow-hidden bg-bg-2">
        <img src={product.img} alt={title} className="card-img h-full w-full object-cover" loading="lazy" />
        {sale ? (
          <span
            className={cn("absolute top-3 left-3 flex items-center gap-1 rounded-sm px-2.5 py-1 font-display text-sm font-bold uppercase", badge?.className)}
            style={badge?.style}
          >
            <Zap className="h-3 w-3 fill-current" />
            {sale.discount_type === "percent" ? `-${sale.discount_value}%` : "Flash sale"}
          </span>
        ) : product.badge && (
          <span className={cn("absolute top-3 left-3 rounded-sm px-2.5 py-1 font-display text-sm font-bold uppercase", BADGE_CLASS[product.badge])}>
            {BADGE_LABEL[product.badge]}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col border-t-2 border-transparent p-5 transition-colors group-hover:border-accent">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="truncate font-display text-sm font-semibold tracking-wide text-accent uppercase">{product.make}</span>
          {/* <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-fg-muted">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            {product.rating.toFixed(1)}
          </span> */}
        </div>

        <Tooltip>
          <TooltipTrigger asChild>
            <h3 className="mb-4 line-clamp-2 font-display text-lg leading-snug font-bold text-fg transition-colors group-hover:text-accent">{title}</h3>
          </TooltipTrigger>
          <TooltipContent side="top">{title}</TooltipContent>
        </Tooltip>

        <div className="mt-auto flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className={cn("font-display text-2xl font-bold", discounted !== null ? "text-danger" : "text-fg")}>
              {discounted !== null ? formatCurrency(discounted) : `A$${product.price.toLocaleString()}`}
            </span>
            {discounted !== null ? (
              <span className="text-sm text-fg-muted/60 line-through">{formatCurrency(product.price)}</span>
            ) : (
              product.oldPrice && (
                <span className="text-sm text-fg-muted/60 line-through">A${product.oldPrice.toLocaleString()}</span>
              )
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Button size="icon" onClick={handleAdd} disabled={outOfStock} title="Add to Cart" aria-label="Add to cart">
              <ShoppingCart className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="dark" onClick={handleBuyNow} disabled={outOfStock} title="Buy Now" aria-label="Buy now">
              <Zap className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {sale && discounted === null && (
          <p className="mt-2 text-xs font-bold uppercase text-danger">{saleNote(sale)}</p>
        )}
        <div className="mt-3 flex items-center gap-2 text-xs text-fg-muted">
          <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", STOCK_DOT[product.stock.status])} />
          {product.stock.label}
        </div>
      </div>
    </Link>
  );
}