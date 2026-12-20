// schema.org Product for a part page, matching what the page shows.

import { HANDLING_DAYS, RETURN_WINDOW_DAYS, TRANSIT_DAYS } from "@/constants/policies";
import { SHIPPING_METHOD } from "@/constants/shipping";
import { buildFitmentJsonLd, buildProductDescription, mapAvailability, mapItemCondition, validGtin } from "@/lib/seo";
import type { ApiProduct } from "@/types/apiProduct";
import { formatProductTitle } from "@/utils/productTitle";

const days = ({ min, max }: { min: number; max: number }) => ({
  "@type": "QuantitativeValue",
  minValue: min,
  maxValue: max,
  unitCode: "DAY",
});

// Pickup-only parts never post; courier quotes depend on the postcode.
function buildShipping(product: ApiProduct) {
  if (product.shipping_method === SHIPPING_METHOD.PICKUP) return {};
  const flat = product.shipping_method !== SHIPPING_METHOD.CALCULATED;
  return {
    shippingDetails: {
      "@type": "OfferShippingDetails",
      ...(flat ? { shippingRate: { "@type": "MonetaryAmount", value: product.shipping_cost ?? 0, currency: "AUD" } } : {}),
      shippingDestination: { "@type": "DefinedRegion", addressCountry: "AU" },
      deliveryTime: { "@type": "ShippingDeliveryTime", handlingTime: days(HANDLING_DAYS), transitTime: days(TRANSIT_DAYS) },
    },
  };
}

// The crossed-out price, so search can show the part as reduced.
function buildWasPrice({ compare_price: was, price }: ApiProduct) {
  if (was === null || was <= price) return {};
  return {
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      priceType: "https://schema.org/StrikethroughPrice",
      price: String(was),
      priceCurrency: "AUD",
    },
  };
}

export function buildProductJsonLd(product: ApiProduct, origin: string) {
  const url = `${origin}/product/${product.slug}`;
  // Same MPN the Merchant feed sends (override, else product), not the SKU.
  const mpn = product.display?.mpn ?? product.mpn ?? null;
  const fits = buildFitmentJsonLd(product.display?.vehicle_fitments ?? (product.vehicle ? [product.vehicle] : []));
  const category = product.categories?.[0]?.name;
  const gtin = validGtin(product.barcode);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    url,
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
      ...buildWasPrice(product),
      availability: `https://schema.org/${mapAvailability(product.stock_status)}`,
      itemCondition: `https://schema.org/${mapItemCondition(product.display?.condition ?? product.condition)}`,
      url,
      seller: { "@id": `${origin}/#store` },
      ...(mpn ? { mpn } : {}),
      // Mirrors the published shipping and returns policies.
      ...buildShipping(product),
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "AU",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: RETURN_WINDOW_DAYS,
      },
    },
  };
}
