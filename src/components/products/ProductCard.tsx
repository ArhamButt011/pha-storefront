import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Zap } from "lucide-react";
import { cn } from "@/utils/cn";
import { useCart } from "@/hooks/useCart";
import { productToCartItem } from "@/utils/productToCartItem";
import { STOCK_DOT } from "@/constants/stock";
import { Button } from "@/components/ui/button";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { useStorefrontContent } from "@/context/StorefrontContentContext";
import { isProductOnSale, promoThemeStyle, saleNote, salePrice } from "@/utils/flashSale";
import { formatCurrency } from "@/utils/currency";
import { formatProductTitle } from "@/utils/productTitle";
import type { Product } from "@/types/product";

// Grids are 2 columns below xl, then 3 or 4 within max-w-site.
const CARD_SIZES = "(min-width: 1280px) 420px, 50vw";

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
        <ResponsiveImage
          image={product.images?.[0] ?? { src: product.img }}
          fallbackAlt={title}
          sizes={CARD_SIZES}
          className="card-img h-full w-full object-cover"
        />
        {sale ? (
          <span
            className={cn("absolute top-2 left-2 flex items-center gap-1 rounded-sm px-2 py-0.5 font-display text-xs font-bold uppercase sm:top-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-sm", badge?.className)}
            style={badge?.style}
          >
            <Zap className="h-3 w-3 fill-current" />
            {sale.discount_type === "percent" ? `-${sale.discount_value}%` : "Flash sale"}
          </span>
        ) : product.badge && (
          <span className={cn("absolute top-2 left-2 rounded-sm px-2 py-0.5 font-display text-xs font-bold uppercase sm:top-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-sm", BADGE_CLASS[product.badge])}>
            {BADGE_LABEL[product.badge]}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col border-t-2 border-transparent p-3 transition-colors sm:p-5 group-hover:border-accent">
        <div className="mb-1 flex items-center justify-between gap-2 sm:mb-1.5">
          <span className="truncate font-display text-xs font-semibold sm:text-sm tracking-wide text-accent uppercase">{product.make}</span>
          {/* <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-fg-muted">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            {product.rating.toFixed(1)}
          </span> */}
        </div>

        <Tooltip>
          <TooltipTrigger asChild>
            <h3 className="mb-3 line-clamp-2 font-display text-sm leading-snug font-bold text-fg sm:mb-4 sm:text-lg transition-colors group-hover:text-accent">{title}</h3>
          </TooltipTrigger>
          <TooltipContent side="top">{title}</TooltipContent>
        </Tooltip>

        <div className="mt-auto flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className={cn("font-display text-lg font-bold sm:text-2xl", discounted !== null ? "text-danger" : "text-fg")}>
              {discounted !== null ? formatCurrency(discounted) : `A$${product.price.toLocaleString()}`}
            </span>
            {discounted !== null ? (
              <span className="text-xs text-fg-muted/60 line-through sm:text-sm">{formatCurrency(product.price)}</span>
            ) : (
              product.oldPrice && (
                <span className="text-xs text-fg-muted/60 line-through sm:text-sm">A${product.oldPrice.toLocaleString()}</span>
              )
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Button size="icon" className="h-9 w-9 sm:h-10 sm:w-10" onClick={handleAdd} disabled={outOfStock} title="Add to Cart" aria-label="Add to cart">
              <ShoppingCart className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="dark" className="h-9 w-9 sm:h-10 sm:w-10" onClick={handleBuyNow} disabled={outOfStock} title="Buy Now" aria-label="Buy now">
              <Zap className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {sale && discounted === null && (
          <p className="mt-2 text-xs font-bold uppercase text-danger">{saleNote(sale)}</p>
        )}
        <div className="mt-2 flex items-center gap-2 text-xs text-fg-muted sm:mt-3">
          <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", STOCK_DOT[product.stock.status])} />
          {product.stock.label}
        </div>
      </div>
    </Link>
  );
}
