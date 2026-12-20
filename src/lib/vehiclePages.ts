// Finds which vehicle and category pages exist, for loaders and their links.

import { STOCKED_MAKES, makeShopHref } from "@/constants/makes";
import { VEHICLE_PAGES_CACHE_MS } from "@/constants/seo";
import { getCategories } from "@/lib/api/categories";
import { getListingFacts, getVehicleCategories, getVehicleLandings, type ListingFactsParams } from "@/lib/api/seo";
import { categoryNoun } from "@/lib/listingCopy";
import { cached } from "@/lib/serverCache";
import type { ApiVehicle } from "@/types/apiProduct";
import type { ApiCategory } from "@/types/category";
import type {
  ListingFacts,
  VehicleCategoryLanding,
  VehicleLanding,
  VehicleLinkChip,
  VehicleParams,
  VehicleTarget,
} from "@/types/seo";
import { categoryPath, toSlug, vehicleCategoryPath, vehiclePath } from "@/utils/shopPaths";

export const loadVehicleLandings = () =>
  cached("vehicles", VEHICLE_PAGES_CACHE_MS, () => getVehicleLandings().then((res) => res.data));

// These pages are extra links, so an outage hides them, never the page.
export const loadVehicleCategories = () =>
  cached("vehicle-categories", VEHICLE_PAGES_CACHE_MS, () => getVehicleCategories().then((res) => res.data)).catch(
    (): VehicleCategoryLanding[] => [],
  );

/** Stock facts for a listing's copy; without them the copy is left out. */
export const loadListingFacts = (params: ListingFactsParams) =>
  getListingFacts(params)
    .then((res): ListingFacts | null => res.data)
    .catch(() => null);

/** The page a /parts URL names, or null when there isn't one. */
export function resolveVehicleTarget(
  params: VehicleParams,
  vehicles: VehicleLanding[],
  rows: VehicleCategoryLanding[],
): VehicleTarget | null {
  const make = vehicles.find((v) => v.slug === params.make);
  if (!make) return null;
  const model = make.models.find((m) => m.slug === params.model) ?? null;
  const categorySlug = params.category ?? (model ? undefined : params.model);
  if (params.category && !model) return null;
  if (!categorySlug) return { make, model, category: null };
  const category = rows.find(
    (r) => r.make_slug === make.slug && r.model_slug === (model?.slug ?? null) && r.category_slug === categorySlug,
  );
  return category ? { make, model, category } : null;
}

export const vehicleName = (row: { make: string; model?: string | null }) => [row.make, row.model].filter(Boolean).join(" ");

export const vehicleCategoryHref = (row: VehicleCategoryLanding) =>
  vehicleCategoryPath(row.make_slug, row.model_slug, row.category_slug);

/** "Land Rover Discovery headlights" links for one category page. */
export function categoryVehicleLinks(rows: VehicleCategoryLanding[], categorySlug: string, limit: number): VehicleLinkChip[] {
  return rows
    .filter((r) => r.category_slug === categorySlug)
    .sort((a, b) => b.count - a.count)
    .slice(0, limit)
    .map((r) => ({ label: vehicleName(r), to: vehicleCategoryHref(r), count: r.count }));
}

/** Pages for the vehicles one part fits, most specific first. */
export function productVehicleLinks(
  fitments: Partial<ApiVehicle>[],
  categorySlug: string | undefined,
  vehicles: VehicleLanding[],
  rows: VehicleCategoryLanding[],
  limit: number,
): VehicleLinkChip[] {
  const links = new Map<string, VehicleLinkChip & { rank: number }>();
  const add = (rank: number, link: VehicleLinkChip) => {
    if (!links.has(link.to)) links.set(link.to, { ...link, rank });
  };
  for (const fit of fitments) {
    const make = vehicles.find((v) => v.slug === toSlug(fit.make ?? ""));
    if (!make) continue;
    const model = make.models.find((m) => m.slug === toSlug(fit.model ?? ""));
    const row = rows.find(
      (r) => r.make_slug === make.slug && r.model_slug === (model?.slug ?? null) && r.category_slug === categorySlug,
    );
    if (row) add(0, { label: `${vehicleName(row)} ${categoryNoun(row.category)}`, to: vehicleCategoryHref(row), count: row.count });
    if (model) add(1, { label: `${make.make} ${model.model} parts`, to: vehiclePath(make.slug, model.slug), count: model.count });
    add(2, { label: `${make.make} parts`, to: vehiclePath(make.slug), count: make.count });
  }
  return [...links.values()]
    .sort((a, b) => a.rank - b.rank)
    .slice(0, limit)
    .map(({ rank: _rank, ...link }) => link);
}

export const targetPath = ({ make, model, category }: VehicleTarget) =>
  category ? vehicleCategoryHref(category) : vehiclePath(make.slug, model?.slug);

export const targetVehicle = ({ make, model }: VehicleTarget) => vehicleName({ make: make.make, model: model?.model });

/** "Jeep Parts", or "Jeep Wrangler Headlights" on a part type page. */
export const targetHeading = (target: VehicleTarget) =>
  `${targetVehicle(target)} ${target.category ? categoryNoun(target.category.category) : "Parts"}`;

/** Where a vehicle page that no longer qualifies should send people. */
export async function vehicleFallbackPath(params: VehicleParams): Promise<string | null> {
  const vehicles = await loadVehicleLandings();
  const make = vehicles.find((v) => v.slug === params.make);
  if (!make) {
    // A stocked make with too few parts for a page still has a shop filter.
    const stocked = !params.model && STOCKED_MAKES.find((m) => toSlug(m.name) === params.make);
    return stocked ? makeShopHref(stocked.name) : null;
  }
  // Too few parts in a real category now, so show that vehicle's others.
  const model = make.models.find((m) => m.slug === params.model);
  const categorySlug = params.category ? model && params.category : params.model;
  if (!categorySlug) return null;
  const { data } = await getCategories({ slugs: categorySlug, limit: 1 });
  return data.items.length ? vehiclePath(make.slug, model?.slug) : null;
}

/** Part types of one vehicle; types too small for a page use the filter. */
export function vehicleTypeLinks(
  { make, model, category }: VehicleTarget,
  rows: VehicleCategoryLanding[],
  categories: ApiCategory[],
): VehicleLinkChip[] {
  const fitQuery = new URLSearchParams({ make: make.make, ...(model ? { model: model.model } : {}) }).toString();
  const pages = new Map(
    rows.filter((r) => r.make_slug === make.slug && r.model_slug === (model?.slug ?? null)).map((r) => [r.category_slug, r]),
  );
  return categories
    .filter((c) => (c.product_count ?? 0) > 0 && c.slug !== category?.category_slug)
    .sort((a, b) => b.product_count - a.product_count)
    .map((c) => {
      const row = pages.get(c.slug);
      return { label: c.name, to: row ? vehicleCategoryHref(row) : `${categoryPath(c.slug)}?${fitQuery}`, count: c.product_count };
    });
}

/** Models of the make, or the same part type for its other models. */
export function vehicleModelLinks({ make, model, category }: VehicleTarget, rows: VehicleCategoryLanding[]): VehicleLinkChip[] {
  if (!category) {
    return model ? [] : make.models.map((m) => ({ label: m.model, to: vehiclePath(make.slug, m.slug), count: m.count }));
  }
  return rows
    .filter(
      (r) => r.make_slug === make.slug && r.model_slug && r.model_slug !== model?.slug && r.category_slug === category.category_slug,
    )
    .map((r) => ({ label: vehicleName(r), to: vehicleCategoryHref(r), count: r.count }));
}
