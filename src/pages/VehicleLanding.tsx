import { redirect, useNavigate } from "react-router-dom";
import type { Route } from "./+types/VehicleLanding";
import { PageBanner } from "@/components/common/PageBanner";
import { JsonLd } from "@/components/common/JsonLd";
import { ProductCard } from "@/components/products/ProductCard";
import { VehicleLinkChips } from "@/components/vehicles/VehicleLinkChips";
import { Pagination } from "@/components/ui/pagination";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { STOCKED_MAKES, makeShopHref } from "@/constants/makes";
import { SHOP_FILTER_PARAMS } from "@/constants/shopFilters";
import { VEHICLES_PATH } from "@/constants/seo";
import { getCategories } from "@/lib/api/categories";
import { getProducts } from "@/lib/api/product";
import { getVehicleLandings } from "@/lib/api/seo";
import { redirectOrNotFound } from "@/lib/redirects";
import { buildItemListJsonLd, buildMeta, getLayoutSeo, getOrigin, templateMeta } from "@/lib/seo";
import { mapApiProductToProduct } from "@/utils/mapApiProduct";
import { formatProductTitle } from "@/utils/productTitle";
import { categoryPath, toSlug, vehiclePath } from "@/utils/shopPaths";

// Divides evenly into the 2- and 3-column grids, like the shop.
const PAGE_SIZE = 12;

export async function loader({ request, params }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const page = Math.max(1, Number(url.searchParams.get(SHOP_FILTER_PARAMS.page) ?? "1") || 1);
  const { data: vehicles } = await getVehicleLandings();
  const make = vehicles.find((v) => v.slug === params.make);
  const model = make && params.model ? make.models.find((m) => m.slug === params.model) : undefined;

  if (!make || (params.model && !model)) {
    // A stocked make with too few parts for a page still has a shop filter.
    const stocked = !params.model && STOCKED_MAKES.find((m) => toSlug(m.name) === params.make);
    if (stocked) throw redirect(makeShopHref(stocked.name), 302);
    return redirectOrNotFound(request);
  }

  const fit = { make: make.make, model: model?.model };
  const [productsRes, categoriesRes] = await Promise.all([
    getProducts({ ...fit, page, limit: PAGE_SIZE }),
    getCategories({ ...fit, limit: 100 }),
  ]);
  // Past the last page is a dead URL, not an empty page to index.
  if (page > 1 && page > productsRes.data.totalPages) return redirectOrNotFound(request);
  return {
    make,
    model: model ?? null,
    products: productsRes.data.items,
    total: productsRes.data.total,
    totalPages: Math.max(1, productsRes.data.totalPages),
    page,
    categories: categoriesRes.data.items.filter((c) => (c.product_count ?? 0) > 0),
    origin: getOrigin(request),
  };
}

export function meta({ data, matches, location }: Route.MetaArgs) {
  if (!data) return [];
  const name = [data.make.make, data.model?.model].filter(Boolean).join(" ");
  const base = vehiclePath(data.make.slug, data.model?.slug);
  // Any param but ?page is a filtered duplicate of this page.
  const extraParams = [...new URLSearchParams(location.search).keys()].some((k) => k !== SHOP_FILTER_PARAMS.page);
  const auto = templateMeta(getLayoutSeo(matches).seo, "vehicle", { vehicle: name, count: data.total });
  return buildMeta(matches, {
    title: `${name} Parts${data.page > 1 ? `, Page ${data.page}` : ""}`,
    autoTitle: data.page > 1 ? undefined : auto.title,
    autoDescription: auto.description,
    path: data.page > 1 ? `${base}?${SHOP_FILTER_PARAMS.page}=${data.page}` : base,
    seo: extraParams ? { noindex: true } : null,
  });
}

export default function VehicleLanding({ loaderData }: Route.ComponentProps) {
  const { make, model, products, total, totalPages, page, categories, origin } = loaderData;
  const navigate = useNavigate();
  const name = model ? `${make.make} ${model.model}` : make.make;
  const base = vehiclePath(make.slug, model?.slug);
  const pageHref = (p: number) => (p > 1 ? `${base}?${SHOP_FILTER_PARAMS.page}=${p}` : base);
  const cards = products.map(mapApiProductToProduct);
  // Category links keep the vehicle, so they land on matching parts only.
  const fitQuery = new URLSearchParams({ make: make.make, ...(model ? { model: model.model } : {}) }).toString();

  return (
    <>
      <PageBanner
        title={`${name} Parts`}
        description={`${total} ${total === 1 ? "part" : "parts"} that fit the ${name}, shipped Australia-wide from Melbourne.`}
        breadcrumbs={[
          { label: "Shop by Vehicle", href: VEHICLES_PATH },
          ...(model ? [{ label: make.make, href: vehiclePath(make.slug) }, { label: model.model }] : [{ label: make.make }]),
        ]}
        image={PAGE_BANNER_IMAGES.shop}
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

        <div className="mb-10 space-y-8">
          {!model && (
            <VehicleLinkChips
              heading={`Shop by ${make.make} model`}
              links={make.models.map((m) => ({ label: m.model, to: vehiclePath(make.slug, m.slug), count: m.count }))}
            />
          )}
          <VehicleLinkChips
            heading={`${name} parts by type`}
            links={categories.map((c) => ({ label: c.name, to: `${categoryPath(c.slug)}?${fitQuery}`, count: c.product_count }))}
          />
        </div>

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
      </main>
    </>
  );
}
