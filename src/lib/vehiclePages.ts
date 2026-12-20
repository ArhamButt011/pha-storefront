// Finds which vehicle and category pages exist, for loaders and their links.

import { VEHICLE_PAGES_CACHE_MS } from "@/constants/seo";
import { getListingFacts, getVehicleCategories, getVehicleLandings, type ListingFactsParams } from "@/lib/api/seo";
import { categoryNoun } from "@/lib/listingCopy";
import { cached } from "@/lib/serverCache";
import type { VehicleLinkChip } from "@/components/vehicles/VehicleLinkChips";
import type { ApiVehicle } from "@/types/apiProduct";
import type { ListingFacts, VehicleCategoryLanding, VehicleLanding, VehicleModelLanding } from "@/types/seo";
import { toSlug, vehicleCategoryPath, vehiclePath } from "@/utils/shopPaths";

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

export interface VehicleTarget {
  make: VehicleLanding;
  model: VehicleModelLanding | null;
  category: VehicleCategoryLanding | null;
}

interface VehicleParams {
  make?: string;
  // A model, or a category when the make has no such model.
  model?: string;
  category?: string;
}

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
