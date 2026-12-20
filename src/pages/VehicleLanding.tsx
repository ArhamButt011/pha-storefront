import { redirect, useNavigate } from "react-router-dom";
import type { Route } from "./+types/VehicleLanding";
import { PageBanner } from "@/components/common/PageBanner";
import { JsonLd } from "@/components/common/JsonLd";
import { ListingIntro } from "@/components/products/ListingIntro";
import { ProductCard } from "@/components/products/ProductCard";
import { VehicleLinkChips } from "@/components/vehicles/VehicleLinkChips";
import { Pagination } from "@/components/ui/pagination";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { STOCKED_MAKES, makeShopHref } from "@/constants/makes";
import { SHOP_FILTER_PARAMS } from "@/constants/shopFilters";
import { LISTING_COPY_HIGHLIGHTS, VEHICLES_PATH } from "@/constants/seo";
import { getCategories } from "@/lib/api/categories";
import { getProducts } from "@/lib/api/product";
import { getCategoryImage } from "@/lib/categoryImages";
import { authenticityLabel, buildListingCopy, categoryNoun } from "@/lib/listingCopy";
import { redirectOrNotFound } from "@/lib/redirects";
import { buildItemListJsonLd, buildMeta, getLayoutSeo, getOrigin, templateMeta } from "@/lib/seo";
import {
  loadListingFacts,
  loadVehicleCategories,
  loadVehicleLandings,
  resolveVehicleTarget,
  vehicleCategoryHref,
  vehicleName,
  type VehicleTarget,
} from "@/lib/vehiclePages";
import { mapApiProductToProduct } from "@/utils/mapApiProduct";
import { formatProductTitle } from "@/utils/productTitle";
import { categoryPath, toSlug, vehiclePath } from "@/utils/shopPaths";

// Divides evenly into the 2- and 3-column grids, like the shop.
const PAGE_SIZE = 12;

const targetPath = ({ make, model, category }: VehicleTarget) =>
  category ? vehicleCategoryHref(category) : vehiclePath(make.slug, model?.slug);

/** Where a vehicle page that no longer qualifies should send people. */
async function fallbackPath(params: Route.LoaderArgs["params"]): Promise<string | null> {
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

export async function loader({ request, params }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const page = Math.max(1, Number(url.searchParams.get(SHOP_FILTER_PARAMS.page) ?? "1") || 1);
  const [vehicles, rows] = await Promise.all([loadVehicleLandings(), loadVehicleCategories()]);
  const target = resolveVehicleTarget(params, vehicles, rows);

  if (!target) {
    const fallback = await fallbackPath(params);
    if (fallback) throw redirect(fallback, 302);
    return redirectOrNotFound(request);
  }

  const { make, model, category } = target;
  const fit = { make: make.make, model: model?.model };
  const [productsRes, categoriesRes, facts] = await Promise.all([
    getProducts({ ...fit, categories: category?.category_id, page, limit: PAGE_SIZE }),
    getCategories({ ...fit, limit: 100 }),
    page === 1 ? loadListingFacts({ ...fit, category: category?.category_id }) : null,
  ]);
  // Past the last page is a dead URL, not an empty page to index.
  if (page > 1 && page > productsRes.data.totalPages) return redirectOrNotFound(request);

  // A part type with its own page links there; small ones to the filter.
  const fitQuery = new URLSearchParams({ make: make.make, ...(model ? { model: model.model } : {}) }).toString();
  const ownRows = rows.filter((r) => r.make_slug === make.slug && r.model_slug === (model?.slug ?? null));
  const typeLinks = categoriesRes.data.items
    .filter((c) => (c.product_count ?? 0) > 0 && c.slug !== category?.category_slug)
    .sort((a, b) => b.product_count - a.product_count)
    .map((c) => {
      const row = ownRows.find((r) => r.category_slug === c.slug);
      return { label: c.name, to: row ? vehicleCategoryHref(row) : `${categoryPath(c.slug)}?${fitQuery}`, count: c.product_count };
    });

  // Models of the make, or the same part type for its other models.
  const modelLinks = category
    ? rows
        .filter((r) => r.make_slug === make.slug && r.model_slug && r.model_slug !== model?.slug && r.category_slug === category.category_slug)
        .map((r) => ({ label: vehicleName(r), to: vehicleCategoryHref(r), count: r.count }))
    : model
      ? []
      : make.models.map((m) => ({ label: m.model, to: vehiclePath(make.slug, m.slug), count: m.count }));

  return {
    target,
    facts,
    typeLinks,
    modelLinks,
    products: productsRes.data.items,
    total: productsRes.data.total,
    totalPages: Math.max(1, productsRes.data.totalPages),
    page,
    origin: getOrigin(request),
  };
}

const targetVehicle = ({ make, model }: VehicleTarget) => vehicleName({ make: make.make, model: model?.model });

/** "Jeep Parts", or "Jeep Wrangler Headlights" on a part type page. */
const targetHeading = (target: VehicleTarget) =>
  `${targetVehicle(target)} ${target.category ? categoryNoun(target.category.category) : "Parts"}`;

export function meta({ data, matches, location }: Route.MetaArgs) {
  if (!data) return [];
  const { target, facts, total, page } = data;
  const base = targetPath(target);
  // Any param but ?page is a filtered duplicate of this page.
  const extraParams = [...new URLSearchParams(location.search).keys()].some((k) => k !== SHOP_FILTER_PARAMS.page);
  const shared = {
    title: `${targetHeading(target)}${page > 1 ? `, Page ${page}` : ""}`,
    pageNumber: page,
    path: page > 1 ? `${base}?${SHOP_FILTER_PARAMS.page}=${page}` : base,
    image: data.products[0]?.attachments?.[0]?.url,
    seo: extraParams ? { noindex: true } : null,
  };
  if (target.category) {
    const kind = (facts && authenticityLabel(facts).toLowerCase()) || "quality";
    const noun = categoryNoun(target.category.category).toLowerCase();
    return buildMeta(matches, {
      ...shared,
      description: `Shop ${total} ${kind} ${noun} for ${target.model ? "the " : ""}${targetVehicle(target)}, with photos, part numbers and fitment years. Delivered Australia-wide.`,
    });
  }
  const auto = templateMeta(getLayoutSeo(matches).seo, "vehicle", { vehicle: targetVehicle(target), count: total });
  return buildMeta(matches, { ...shared, autoTitle: page > 1 ? undefined : auto.title, autoDescription: auto.description });
}

export default function VehicleLanding({ loaderData }: Route.ComponentProps) {
  const { target, facts, typeLinks, modelLinks, products, total, totalPages, page, origin } = loaderData;
  const { make, model, category } = target;
  const navigate = useNavigate();
  const name = targetVehicle(target);
  const heading = targetHeading(target);
  const noun = category ? categoryNoun(category.category) : "Parts";
  const base = targetPath(target);
  const pageHref = (p: number) => (p > 1 ? `${base}?${SHOP_FILTER_PARAMS.page}=${p}` : base);
  const cards = products.map(mapApiProductToProduct);
  const copy = facts?.count
    ? buildListingCopy(facts, {
        noun: noun.toLowerCase(),
        vehicle: model ? `the ${name}` : name,
        highlights: category ? [] : typeLinks.slice(0, LISTING_COPY_HIGHLIGHTS).map((l) => l.label.toLowerCase()),
      })
    : "";
  // Every level above this page, the page itself last and unlinked.
  const trail = [
    { label: make.make, href: vehiclePath(make.slug) },
    ...(model ? [{ label: model.model, href: vehiclePath(make.slug, model.slug) }] : []),
    ...(category ? [{ label: category.category, href: base }] : []),
  ];

  return (
    <>
      <PageBanner
        title={heading}
        description={`${total} ${total === 1 ? "part" : "parts"} that fit the ${name}, shipped Australia-wide from Melbourne.`}
        breadcrumbs={[
          { label: "Shop by Vehicle", href: VEHICLES_PATH },
          ...trail.map((item, i) => (i === trail.length - 1 ? { label: item.label } : item)),
        ]}
        image={category ? getCategoryImage(category.category_slug, 0) : PAGE_BANNER_IMAGES.shop}
      />

      <main className="mx-auto max-w-site px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        {cards.length > 0 && (
          <JsonLd
            data={buildItemListJsonLd(
              cards.map((p) => ({ name: formatProductTitle(p.title), path: `/product/${p.slug}` })),
              origin,
              (page - 1) * PAGE_SIZE + 1,
            )}
          />
        )}

        {!category && (
          <div className="mb-10 space-y-8">
            <VehicleLinkChips heading={`Shop by ${make.make} model`} links={modelLinks} />
            <VehicleLinkChips heading={`${name} parts by type`} links={typeLinks} />
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-3">
          {cards.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={(p) => navigate(pageHref(p))}
          getHref={pageHref}
          className="mt-12"
        />

        {/* Below the grid here, so shoppers see the exact parts first. */}
        {category && (
          <div className="mt-16 space-y-8">
            <VehicleLinkChips heading={`${noun} for other ${make.make} models`} links={modelLinks} />
            <VehicleLinkChips heading={`More ${name} parts`} links={typeLinks} />
          </div>
        )}

        <ListingIntro eyebrow="About this range" title={heading} text={copy} className="mt-16" />
      </main>
    </>
  );
}
