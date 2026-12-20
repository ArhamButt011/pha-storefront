import { useCallback, useEffect, useState } from "react";
import { redirect, useLocation, useNavigation } from "react-router-dom";
import type { Route } from "./+types/ProductsListing";
import { PageBanner } from "@/components/common/PageBanner";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { getCategoryImage } from "@/lib/categoryImages";
import { ActiveFilters } from "@/components/products/ActiveFilters";
import { FilterSidebar, type FacetOption, type FilterSidebarProps } from "@/components/products/FilterSidebar";
import { MobileFilterSheet } from "@/components/products/MobileFilterSheet";
import { ResultsHeader } from "@/components/products/ResultsHeader";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductGridSkeleton } from "@/components/products/ProductGridSkeleton";
import { ListingIntro } from "@/components/products/ListingIntro";
import { JsonLd } from "@/components/common/JsonLd";
import { Pagination } from "@/components/ui/pagination";
import { useVehicle } from "@/context/VehicleContext";
import { useShopFilters } from "@/hooks/useShopFilters";
import { getCategory, getCategories } from "@/lib/api/categories";
import { getProducts } from "@/lib/api/product";
import { mapApiProductToProduct } from "@/utils/mapApiProduct";
import { buildItemListJsonLd, buildMeta, getLayoutSeo, getOrigin, stripHtml, templateMeta } from "@/lib/seo";
import { formatProductTitle } from "@/utils/productTitle";
import { redirectOrNotFound } from "@/lib/redirects";
import { ApiError } from "@/lib/api/client";
import { CATEGORY_VEHICLE_LINKS, LISTING_COPY_HIGHLIGHTS } from "@/constants/seo";
import { broadestNames, buildListingCopy, categoryNoun } from "@/lib/listingCopy";
import { categoryVehicleLinks, loadListingFacts, loadVehicleCategories } from "@/lib/vehiclePages";
import { VehicleLinkChips, type VehicleLinkChip } from "@/components/vehicles/VehicleLinkChips";
import { categoryPath } from "@/utils/shopPaths";
import type { ApiCategory } from "@/types/category";
import type { ListingFacts, SeoMeta } from "@/types/seo";
import {
  SHOP_FILTER_PARAMS,
  DEFAULT_SORT,
  type StockFilterValue,
  type ConditionFilterValue,
  type AuthenticityFilterValue,
} from "@/constants/shopFilters";

// Divides evenly into the 2- and 3-column grids.
const PAGE_SIZE = 12;

// Query params that don't change what a listing is about; the rest noindex.
const LISTING_INDEXABLE_PARAMS = new Set<string>([SHOP_FILTER_PARAMS.page, SHOP_FILTER_PARAMS.categories]);

const isFilteredView = (search: string) => [...new URLSearchParams(search).keys()].some((k) => !LISTING_INDEXABLE_PARAMS.has(k));

// Old category links used Mongo ids; anything else is a slug.
const OBJECT_ID = /^[a-f\d]{24}$/i;

// Unknown id or slug resolves to null; an API outage still throws.
async function findRouteCategory(key: string): Promise<ApiCategory | null> {
  if (OBJECT_ID.test(key)) {
    return getCategory(key)
      .then((res) => res.data)
      .catch((err) => {
        if (err instanceof ApiError && err.status === 404) return null;
        throw err;
      });
  }
  const res = await getCategories({ slugs: key, limit: 1 });
  return res.data.items[0] ?? null;
}

// UI sort to API sort; "newest" and "rating" have no API sort, so default.
function mapSortToApiParam(sort: string): string | undefined {
  switch (sort) {
    case "price-asc":
      return "price_low_high";
    case "price-desc":
      return "price_high_low";
    default:
      return undefined;
  }
}

// Reads params exactly as useShopFilters does, so SSR matches the client.
export async function loader({ request, params }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const sp = url.searchParams;
  const P = SHOP_FILTER_PARAMS;

  const categoryIds = sp.getAll(P.categories);

  const priceMin = sp.get(P.priceMin) ?? "";
  const priceMax = sp.get(P.priceMax) ?? "";
  const sort = sp.get(P.sort) ?? DEFAULT_SORT;
  const page = Math.max(1, Number(sp.get(P.page) ?? "1") || 1);
  const stock = (sp.get(P.stock) as StockFilterValue | null) ?? undefined;
  const search = sp.get(P.search)?.trim() || undefined;
  const condition = (sp.get(P.condition) as ConditionFilterValue | null) ?? undefined;
  const authenticity = (sp.get(P.authenticity) as AuthenticityFilterValue | null) ?? undefined;
  const mpn = sp.get(P.mpn)?.trim() || undefined;
  const sku = sp.get(P.sku)?.trim() || undefined;

  const make = sp.get("make") || undefined;
  const model = sp.get("model") || undefined;
  const model_code = sp.get("model_code") || undefined;
  const year_from = sp.get("year_from") || undefined;

  const origin = getOrigin(request);

  // Slugs are canonical; old /shop/<id> links 301 to them.
  let category: ApiCategory | null = null;
  if (params.categoryId) {
    category = await findRouteCategory(params.categoryId);
    if (!category) return redirectOrNotFound(request);
    if (OBJECT_ID.test(params.categoryId) && category.slug) {
      sp.delete(P.categories);
      const qs = sp.toString();
      throw redirect(`${categoryPath(category.slug)}${qs ? `?${qs}` : ""}`, 301);
    }
    if (categoryIds.length === 0) categoryIds.push(category._id);
  }

  // Facet counts follow the other filters but never `categories` itself.
  const sharedFilterParams = {
    search,
    price_min: priceMin ? Number(priceMin) : undefined,
    price_max: priceMax ? Number(priceMax) : undefined,
    condition,
    authenticity,
    mpn,
    sku,
    make,
    model,
    model_code,
    year: year_from,
  };

  try {
    const [productsRes, partTypesRes] = await Promise.all([
      getProducts({
        ...sharedFilterParams,
        page,
        limit: PAGE_SIZE,
        categories: categoryIds.length ? categoryIds.join(",") : undefined,
        sort: mapSortToApiParam(sort),
        stock,
      }),
      getCategories({ ...sharedFilterParams, limit: 100 }),
    ]);

    // Past the last page is a dead URL, not an empty page to index.
    if (page > 1 && page > productsRes.data.totalPages) return redirectOrNotFound(request);

    const plain = category !== null && page === 1 && !isFilteredView(url.search);
    const [facts, vehicleCategories] = plain
      ? await Promise.all([loadListingFacts({ category: category!._id }), loadVehicleCategories()])
      : [null, []];

    return {
      category,
      facts,
      vehicleLinks: category ? categoryVehicleLinks(vehicleCategories, category.slug, CATEGORY_VEHICLE_LINKS) : [],
      products: productsRes.data.items,
      total: productsRes.data.total,
      totalPages: Math.max(1, productsRes.data.totalPages),
      partTypes: partTypesRes.data.items.map((c) => ({
        id: c._id,
        name: c.name,
        count: c.product_count ?? 0,
      })),
      origin,
      error: null as string | null,
    };
  } catch (err) {
    // Redirects and 404s are thrown responses, not load failures.
    if (err instanceof Response) throw err;
    console.error(err);
    return {
      category,
      facts: null,
      vehicleLinks: [],
      products: [],
      total: 0,
      totalPages: 1,
      partTypes: [],
      origin,
      error: "Failed to load products. Please try again.",
    };
  }
}

export function meta({ data, matches, location }: Route.MetaArgs) {
  if (!data) return [];
  const { category } = data;
  const sp = new URLSearchParams(location.search);
  const page = Number(sp.get(SHOP_FILTER_PARAMS.page) ?? "1") || 1;
  // Search, filter and sort views duplicate the category, so keep them out.
  const filtered = isFilteredView(location.search);
  const basePath = category ? categoryPath(category.slug) : "/shop";
  const auto = category ? templateMeta(getLayoutSeo(matches).seo, "category", { name: category.name }) : null;
  return buildMeta(matches, {
    title: `${category ? category.name : "Shop All Parts"}${page > 1 ? `, Page ${page}` : ""}`,
    pageNumber: page,
    description: category ? stripHtml(category.description ?? "") : "",
    autoTitle: page > 1 ? undefined : auto?.title,
    autoDescription: auto?.description,
    // Page 2+ is its own canonical so crawlers index the products on it.
    path: page > 1 ? `${basePath}?${SHOP_FILTER_PARAMS.page}=${page}` : basePath,
    // An empty category is a thin page until parts are added to it.
    seo: filtered || data.error || data.total === 0 ? { ...category?.seo, noindex: true } : pagedSeo(category?.seo, page),
    image: category ? data.products[0]?.attachments?.[0]?.url : undefined,
    // Page 2+ keeps its own title, so pages don't share one.
    pageKey: category || page > 1 ? undefined : "shop",
  });
}

// A canonical override names page 1, so page 2+ keeps its own canonical.
function pagedSeo(seo: SeoMeta | undefined, page: number) {
  return seo && page > 1 ? { ...seo, canonical_url: "" } : seo;
}

const listingIntro = (name: string, facts: ListingFacts | null, links: VehicleLinkChip[]) =>
  facts?.count
    ? buildListingCopy(facts, {
        noun: categoryNoun(name).toLowerCase(),
        highlights: broadestNames(links.map((l) => l.label), LISTING_COPY_HIGHLIGHTS),
      })
    : "";

export default function ProductsListing({ loaderData }: Route.ComponentProps) {
  // The route holds a slug; the filters and API work in category ids.
  const filters = useShopFilters(loaderData.category?._id);
  const { search } = useLocation();
  const pageHref = (page: number) => {
    const next = new URLSearchParams(search);
    if (page > 1) next.set(SHOP_FILTER_PARAMS.page, String(page));
    else next.delete(SHOP_FILTER_PARAMS.page);
    const qs = next.toString();
    return qs ? `?${qs}` : ".";
  };
  const { vehicle } = useVehicle();
  const navigation = useNavigation();
  // A navigation here is a filter or page change re-running the loader.
  const loading = navigation.state !== "idle";

  const category = loaderData.category;
  // Only the plain category view is indexed, so only it carries copy/JSON-LD.
  const indexable = !isFilteredView(search);
  const partTypes: FacetOption[] = loaderData.partTypes;
  const categoryProducts = loaderData.products.map(mapApiProductToProduct);
  const total = loaderData.total;
  const totalPages = loaderData.totalPages;

  // Inputs update as typed; the URL (and loader) only after a pause.
  const [priceMinInput, setPriceMinInput] = useState(filters.priceMin);
  const [priceMaxInput, setPriceMaxInput] = useState(filters.priceMax);

  const PRICE_DEBOUNCE_MS = 400;

  // One debounce for both bounds: two separate setters race and drop one.
  useEffect(() => {
    const timer = setTimeout(() => {
      // Skip no-op writes: every setter resets `page`, losing the URL's page.
      if (priceMinInput !== filters.priceMin || priceMaxInput !== filters.priceMax) {
        filters.setPriceRange(priceMinInput, priceMaxInput);
      }
    }, PRICE_DEBOUNCE_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [priceMinInput, priceMaxInput]);

  // Stable reference, or the memoised FilterSidebar re-renders every time.
  const clearAll = useCallback(() => {
    setPriceMinInput("");
    setPriceMaxInput("");
    filters.clearAll();
  }, [filters.clearAll]);

  // Clears the local inputs too, in one setPriceRange call (see above).
  const clearPrice = useCallback(() => {
    setPriceMinInput("");
    setPriceMaxInput("");
    filters.setPriceRange("", "");
  }, [filters.setPriceRange]);

  const title = filters.search
    ? `Search results for "${filters.search}"`
    : category?.name ?? "All Parts";
  const description = filters.search
    ? `Showing parts matching "${filters.search}"${category ? ` in ${category.name}` : ""}.`
    : category
    ? `Browse our full range of ${categoryNoun(category.name).toLowerCase()} for your vehicle.`
    : "Genuine and aftermarket car parts for every major make, shipped Australia-wide from Melbourne.";
  // Staff's own words win; otherwise the copy comes from live stock.
  const intro = category ? category.description || listingIntro(category.name, loaderData.facts, loaderData.vehicleLinks) : "";
  const breadcrumbItems = category
    ? [{ label: "Categories", href: "/categories" }, { label: category.name }]
    : [{ label: filters.search ? "Search Results" : "All Parts" }];


  const filterProps: FilterSidebarProps = {
    partTypes,
    selectedPartTypeIds: filters.categoryIds,
    onTogglePartType: filters.toggleCategory,
    priceMin: priceMinInput,
    priceMax: priceMaxInput,
    onPriceMinChange: setPriceMinInput,
    onPriceMaxChange: setPriceMaxInput,
    stock: filters.stock,
    onStockChange: filters.setStock,
    onClearAll: clearAll,
  };
  const activeFilterCount =
    filters.categoryIds.length +
    (filters.priceMin || filters.priceMax ? 1 : 0) +
    (filters.stock ? 1 : 0) +
    (vehicle?.make ? 1 : 0);

  return (
    <>
      <PageBanner
        title={title}
        description={description}
        breadcrumbs={breadcrumbItems}
        image={category ? getCategoryImage(category.slug, 0) : PAGE_BANNER_IMAGES.shop}
      />

      <main className="mx-auto max-w-site px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        {indexable && categoryProducts.length > 0 && (
          <JsonLd
            data={buildItemListJsonLd(
              categoryProducts.map((p) => ({ name: formatProductTitle(p.title), path: `/product/${p.slug}` })),
              loaderData.origin,
              (filters.page - 1) * PAGE_SIZE + 1,
            )}
          />
        )}
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">
          {/* Desktop sidebar; phones and tablets use the sheet in the results bar. */}
          <FilterSidebar {...filterProps} className="hidden lg:block" />

          <div className="min-w-0 flex-1">
            <ResultsHeader
              count={total}
              sort={filters.sort}
              onSortChange={filters.setSort}
              filterTrigger={
                <MobileFilterSheet {...filterProps} activeCount={activeFilterCount} resultCount={total} />
              }
            />
            <ActiveFilters
              filters={filters}
              categories={partTypes}
              vehicle={vehicle}
              onClearPrice={clearPrice}
              className="-mt-2 mb-8"
            />

            {loading ? (
              <ProductGridSkeleton count={PAGE_SIZE} />
            ) : loaderData.error ? (
              <div className="rounded-lg bg-bg-2 px-6 py-16 text-center text-fg-muted">{loaderData.error}</div>
            ) : categoryProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-3">
                {categoryProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="rounded-lg bg-bg-2 px-6 py-16 text-center text-fg-muted">
                No parts match your current filters.
              </div>
            )}

            <Pagination page={filters.page} totalPages={totalPages} onPageChange={filters.setPage} getHref={pageHref} className="mt-12" />

            {indexable && filters.page === 1 && category && (
              <>
                <VehicleLinkChips heading={`${categoryNoun(category.name)} by vehicle`} links={loaderData.vehicleLinks} className="mt-16" />
                <ListingIntro eyebrow="About this range" title={categoryNoun(category.name)} text={intro} className="mt-16" />
              </>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
