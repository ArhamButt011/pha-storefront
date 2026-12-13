import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Zap } from "lucide-react";
import type { Route } from "./+types/ProductDetails";
import { PageBanner } from "@/components/common/PageBanner";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { getCategoryImage } from "@/lib/categoryImages";
import { ImageGallery } from "@/components/product/ImageGallery";
import { FitmentBadge } from "@/components/product/FitmentBadge";
import { ProductTabs } from "@/components/product/ProductTabs";
import { ProductConditionQuantityRow } from "@/components/product/ProductConditionQuantityRow";
import { AcceptedPayments } from "@/components/product/AcceptedPayments";
import { ShippingReturnsPayments } from "@/components/product/ShippingReturnsPayments";
import { SimilarItems } from "@/components/product/SimilarItems";
import { SIMILAR_ITEMS_LIMIT } from "@/constants/product";
import { Button } from "@/components/ui/button";
import { getProductBySlug, getProducts } from "@/lib/api/product";
import { ApiError } from "@/lib/api/client";
import { mapApiProductToProduct } from "@/utils/mapApiProduct";
import { useCart } from "@/hooks/useCart";
import { productToCartItem } from "@/utils/productToCartItem";
import { formatCurrency } from "@/utils/currency";
import { cn } from "@/utils/cn";
import { FlashSaleCard } from "@/components/common/FlashSaleCard";
import { useStorefrontContent } from "@/context/StorefrontContentContext";
import { isProductOnSale, promoThemeStyle, saleNote, salePrice } from "@/utils/flashSale";
import {
  buildFitmentJsonLd,
  buildMeta,
  buildProductDescription,
  getLayoutSeo,
  getOrigin,
  mapAvailability,
  mapItemCondition,
  stripHtml,
  templateMeta,
  validGtin,
  vehicleLabel,
} from "@/lib/seo";
import { JsonLd } from "@/components/common/JsonLd";
import { HANDLING_DAYS, RETURN_WINDOW_DAYS, TRANSIT_DAYS } from "@/constants/policies";
import { categoryPath } from "@/utils/shopPaths";
import { redirectOrNotFound } from "@/lib/redirects";
import type { ApiProduct } from "@/types/apiProduct";
import { formatProductTitle } from "@/utils/productTitle";

function buildProductJsonLd(product: ApiProduct, origin: string) {
  const canonicalUrl = `${origin}/product/${product.slug}`;
  // Same MPN the Merchant feed sends (override, else product), not the SKU.
  const mpn = product.display?.mpn ?? product.mpn ?? null;
  const fits = buildFitmentJsonLd(product.display?.vehicle_fitments ?? (product.vehicle ? [product.vehicle] : []));
  const category = product.categories?.[0]?.name;
  const gtin = validGtin(product.barcode);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: formatProductTitle(product.title),
    description: buildProductDescription(product),
    ...(product.attachments?.length ? { image: product.attachments.map((a) => a.url) } : {}),
    ...(product.sku ? { sku: product.sku } : {}),
    // No brand, no field: the feed never invents one, so neither does this.
    ...(product.brand ? { brand: { "@type": "Brand", name: product.brand } } : {}),
    ...(mpn ? { mpn } : {}),
    ...(gtin ? { gtin } : {}),
    ...(category ? { category } : {}),
    ...(fits.length ? { isAccessoryOrSparePartFor: fits } : {}),
    offers: {
      "@type": "Offer",
      // Unformatted backend value, so it can't drift from the Merchant feed.
      price: String(product.price),
      priceCurrency: "AUD",
      availability: `https://schema.org/${mapAvailability(product.stock_status)}`,
      itemCondition: `https://schema.org/${mapItemCondition(product.display?.condition ?? product.condition)}`,
      url: canonicalUrl,
      ...(mpn ? { mpn } : {}),
      // Mirrors the published shipping and returns policies.
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "AU" },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: HANDLING_DAYS.min, maxValue: HANDLING_DAYS.max, unitCode: "DAY" },
          transitTime: { "@type": "QuantitativeValue", minValue: TRANSIT_DAYS.min, maxValue: TRANSIT_DAYS.max, unitCode: "DAY" },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "AU",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: RETURN_WINDOW_DAYS,
      },
    },
  };
}

export async function loader({ params, request }: Route.LoaderArgs) {
  const { slug } = params;

  try {
    const { data: product } = await getProductBySlug(slug!);
    const categoryId = product.categories?.[0]?._id;
    // In the HTML, so crawlers follow these links; a failure hides the row.
    const similar = categoryId
      ? await getProducts({ categories: categoryId, limit: SIMILAR_ITEMS_LIMIT + 1 })
          .then((res) => res.data.items.filter((p) => p._id !== product._id).slice(0, SIMILAR_ITEMS_LIMIT))
          .catch(() => [])
      : [];
    return { product, similar, origin: getOrigin(request) };
  } catch (err) {
    // Only a real 404 is a 404, Google de-indexes it, so outages must 500.
    if (err instanceof ApiError && err.status === 404) return redirectOrNotFound(request);
    throw err;
  }
}

export function meta({ data, matches }: Route.MetaArgs) {
  if (!data) return [];
  const { product } = data;
  const title = formatProductTitle(product.title);
  const auto = templateMeta(getLayoutSeo(matches).seo, "product", {
    title,
    brand: product.brand,
    part_number: product.mpn,
    category: product.categories?.[0]?.name,
    vehicle: vehicleLabel(product.vehicle),
  });
  return buildMeta(matches, {
    title,
    description: auto.customDescription || stripHtml(product.description ?? ""),
    autoTitle: auto.title,
    autoDescription: auto.description || buildProductDescription(product),
    image: product.attachments?.[0]?.url,
    path: `/product/${product.slug}`,
    type: "product",
    seo: product.seo,
  });
}

export default function ProductDetails({ loaderData }: Route.ComponentProps) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const { flash_sale } = useStorefrontContent();
  const [added, setAdded] = useState(false);

  const product = mapApiProductToProduct(loaderData.product);
  const title = formatProductTitle(product.title);
  const jsonLd = buildProductJsonLd(loaderData.product, loaderData.origin);

  // The product's own primary category; the static mock list has other slugs.
  const category = product.categorySlug && product.categoryName ? { slug: product.categorySlug, name: product.categoryName } : null;
  const gallery = product.images ?? [{ src: product.img }];
  const sale = flash_sale?.show_product_badges && isProductOnSale(product.categoryIds, flash_sale) ? flash_sale : null;
  const discounted = sale ? salePrice(product.price, sale) : null;
  const saveBadge = sale ? promoThemeStyle(sale.badge_theme, sale.badge_bg_color, sale.badge_text_color) : null;

  const infoRows = [
    // SKU and Warranty appear further down, so they're not repeated here.
    product.material ? { label: "Material", value: product.material } : null,
  ].filter((row): row is { label: string; value: string } => row !== null);

  function handleAddToCart() {
    if (product.stock.status === "out-of-stock") return;
    try {
      addToCart(productToCartItem(product, qty));
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    } catch (err) {
      console.error(err);
    }
  }

  function handleBuyNow() {
    if (product.stock.status === "out-of-stock") return;
    try {
      addToCart(productToCartItem(product, qty));
      navigate("/checkout");
    } catch (err) {
      console.error(err);
    }
  }

  const outOfStock = product.stock.status === "out-of-stock";

  return (
    <>
      <PageBanner
        title={<span className="line-clamp-2 block text-2xl sm:text-3xl">{title}</span>}
        breadcrumbs={[
          { label: "Shop", href: "/shop" },
          ...(category ? [{ label: category.name, href: categoryPath(category.slug) }] : []),
          { label: title },
        ]}
        image={product.categorySlug ? getCategoryImage(product.categorySlug, 0) : PAGE_BANNER_IMAGES.shop}
      />

      <main className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
        <JsonLd data={jsonLd} />

        <div className="grid gap-10 md:grid-cols-2 lg:gap-14">
          <ImageGallery images={gallery} alt={title} />

          <div>
            {product.grade && (
              <span className="inline-block rounded-sm bg-ink px-2.5 py-1 font-display text-sm font-semibold tracking-wide text-ink-fg uppercase">
                {product.grade}
              </span>
            )}

            <h2 className="mt-4 font-display text-3xl leading-tight font-bold text-fg sm:text-4xl">
              {title}
            </h2>
            {product.shortDescription && (
              <p className="mt-3 leading-relaxed text-fg-muted">{product.shortDescription}</p>
            )}

            {product.fitmentConfirmedFor && (
              <div className="mt-5">
                <FitmentBadge vehicleLabel={product.fitmentConfirmedFor} />
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-baseline gap-3">
              {discounted !== null ? (
                <>
                  <span className="font-display text-4xl font-bold text-danger">{formatCurrency(discounted)}</span>
                  <span className="text-lg text-fg-muted/60 line-through">{formatCurrency(product.price)}</span>
                  <span
                    className={cn("rounded-sm px-2.5 py-1 font-display text-sm font-bold uppercase", saveBadge?.className)}
                    style={saveBadge?.style}
                  >
                    Save {formatCurrency(product.price - discounted)}
                  </span>
                </>
              ) : (
                <>
                  <span className="font-display text-4xl font-bold text-fg">{formatCurrency(product.price)}</span>
                  {product.oldPrice && (
                    <>
                      <span className="text-lg text-fg-muted/60 line-through">
                        {formatCurrency(product.oldPrice)}
                      </span>
                      <span className="rounded-sm bg-ok px-2.5 py-1 font-display text-sm font-bold text-ok-fg uppercase">
                        Save {formatCurrency(product.oldPrice - product.price)}
                      </span>
                    </>
                  )}
                </>
              )}
            </div>

            {sale && (
              <FlashSaleCard
                sale={sale}
                className="mt-5"
                note={discounted !== null ? "Sale price applied at checkout." : `${saleNote(sale)}.`}
              />
            )}

            <ProductConditionQuantityRow
              condition={product.condition}
              qty={qty}
              onQtyChange={setQty}
              stockCount={product.stockCount}
              stockStatus={product.stock.status}
            />

            {outOfStock && (
              <p className="mt-5 font-display font-semibold tracking-wide text-danger uppercase">
                {product.stock.label}
              </p>
            )}

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Button className="w-full" onClick={handleAddToCart} size="lg" disabled={outOfStock}>
                <ShoppingCart className="h-5 w-5" />
                {outOfStock ? "Out of Stock" : added ? "Added to Cart" : "Add to Cart"}
              </Button>
              <Button variant="dark" size="lg" className="w-full" onClick={handleBuyNow} disabled={outOfStock}>
                <Zap className="h-5 w-5" />
                Buy Now
              </Button>
            </div>

            <AcceptedPayments />

            <ShippingReturnsPayments shippingCost={product.shippingCost} shippingMethod={product.shippingMethod} />

            {infoRows.length > 0 && (
              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-6 text-sm">
                {infoRows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-2">
                    <span className="font-display font-semibold tracking-wide text-fg-muted uppercase">
                      {row.label}
                    </span>
                    <span className="font-semibold text-fg">{row.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-20">
          <ProductTabs product={product} />
        </div>

        <SimilarItems
          products={loaderData.similar.map(mapApiProductToProduct)}
          categorySlug={category?.slug}
          categoryTitle={category?.name}
        />
      </main>
    </>
  );
}
