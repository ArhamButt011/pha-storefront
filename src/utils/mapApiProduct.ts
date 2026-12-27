import type { ApiProduct, ApiVehicle } from "@/types/apiProduct";
import { mapApiStockStatus, stockLabel } from "@/constants/stock";
import type { ImageSource } from "@/types/image";
import { attachmentThumbUrl, attachmentToImageSource } from "@/utils/attachmentImage";
import type { Product, VehicleFitmentRow } from "@/types/product";

// Branded "photo coming soon" card for products uploaded without photos.
export const PLACEHOLDER_IMG = "/images/placeholders/part.svg";

function formatYearRange(yearFrom: number | null, yearTo: number | null): string {
  if (yearFrom && yearTo) return yearFrom === yearTo ? `${yearFrom}` : `${yearFrom} to ${yearTo}`;
  if (yearFrom) return `${yearFrom} to present`;
  if (yearTo) return `Up to ${yearTo}`;
  return "—";
}

// Formatting only, the server already picked and deduped the fitments.
function fitmentToRow(f: ApiVehicle): VehicleFitmentRow {
  return {
    make: f.make || "—",
    model: f.model || "—",
    series: f.model_code || "—",
    yearRange: formatYearRange(f.year_from, f.year_to),
  };
}

// Item-specific rows, part numbers get their own PartIdentifiers section.
function buildSpecs(item: ApiProduct) {
  const specs: { label: string; value: string }[] = [];
  const aspects = item.listings?.[0]?.aspects;
  if (aspects) {
    for (const [label, value] of Object.entries(aspects)) {
      if (value) specs.push({ label, value });
    }
  }
  return specs;
}

export function mapApiProductToProduct(item: ApiProduct): Product {
  const hasDiscount = item.compare_price != null && item.compare_price > item.price;
  const primaryCategory = item.categories?.[0];
  const display = item.display;

  const photos = (item.attachments ?? []).filter((a) => a.url);
  const images: ImageSource[] = photos.length ? photos.map(attachmentToImageSource) : [{ src: PLACEHOLDER_IMG }];
  const galleryImages = images.map((img) => img.src);

  return {
    id: item._id,
    categorySlug: primaryCategory?.slug ?? "",
    categoryId: primaryCategory?._id,
    categoryIds: item.categories?.map((c) => c._id) ?? [],

    slug: item.slug,
    categoryName: primaryCategory?.name,
    brand: item.brand ?? "Generic",
    partType: item.tags?.[0] ?? primaryCategory?.name ?? "Part",
    title: item.title,
    img: galleryImages[0],
    gallery: galleryImages,
    images,
    thumb: photos[0] ? attachmentThumbUrl(photos[0]) : PLACEHOLDER_IMG,
    rating: 0,
    price: item.price,
    oldPrice: hasDiscount ? item.compare_price! : undefined,
    badge: hasDiscount ? "sale" : undefined,
    stock: (() => {
      const status = mapApiStockStatus(item.stock_status);
      return { status, label: stockLabel(status, item.stock_count) };
    })(),
   fits: item.vehicle?.make ? [item.vehicle.make] : "all",
   make: item.vehicle?.make ?? null,
   model: item.vehicle?.model ?? null,
   model_code: item.vehicle?.model_code ?? null,
   year_from: item.vehicle?.year_from ?? null,
   year_to: item.vehicle?.year_to ?? null,
vehicleFit: item.vehicle ?? null,
    sku: item.sku ?? undefined,
    mpn: display?.mpn ?? item.mpn ?? undefined,
    supersededPartNumbers: item.listings?.[0]?.superseded_part_number ?? [],
    shippingCost: item.shipping_cost ?? null,
    shippingMethod: item.shipping_method,
    stockCount: item.stock_count ?? null,
    // Server-resolved, marketplace-only overrides are excluded from display.
    condition: display?.condition ?? item.condition ?? undefined,
    conditionNotes: display?.condition_notes ?? undefined,
    authenticity: display?.authenticity ?? item.authenticity ?? undefined,
    warranty: display?.warranty ?? undefined,
    productNote: item.description || undefined,
    vehicleFitments: (display?.vehicle_fitments ?? []).map(fitmentToRow),
    specs: buildSpecs(item),
  };
}
