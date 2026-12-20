import type { Route } from "./+types/SitemapSection";
import {
  BLOG_PATH,
  CONTENT_PAGE_PATH,
  SITEMAP_BLOG_FILE,
  SITEMAP_CORE_FILE,
  SITEMAP_PRODUCTS_FILE,
  SITEMAP_STATIC_PATHS,
} from "@/constants/seo";
import { getSitemapEntries, getSitemapProducts } from "@/lib/api/seo";
import { getOrigin } from "@/lib/seo";
import { renderUrlSet, xmlResponse, type SitemapUrl } from "@/lib/sitemap";
import { vehicleCategoryHref } from "@/lib/vehiclePages";
import { categoryPath, vehiclePath } from "@/utils/shopPaths";
import type { SitemapEntries, SitemapEntry } from "@/types/seo";

const toUrls = (entries: SitemapEntry[], prefix: string): SitemapUrl[] =>
  entries.map((e) => ({ path: `${prefix}/${encodeURIComponent(e.slug)}`, lastmod: e.updated_at }));

function coreUrls(entries: SitemapEntries): SitemapUrl[] {
  const vehicles = entries.vehicles.flatMap((v) => [
    { path: vehiclePath(v.slug) },
    ...v.models.map((m) => ({ path: vehiclePath(v.slug, m.slug) })),
  ]);
  return [
    ...SITEMAP_STATIC_PATHS.map((path) => ({ path })),
    ...entries.categories.map((c) => ({ path: categoryPath(c.slug), lastmod: c.updated_at })),
    ...vehicles,
    ...(entries.vehicle_categories ?? []).map((row) => ({ path: vehicleCategoryHref(row) })),
    ...toUrls(entries.pages, CONTENT_PAGE_PATH),
  ];
}

async function productUrls(page: number): Promise<SitemapUrl[]> {
  const { data } = await getSitemapProducts(page);
  return data.map((p) => ({
    path: `/product/${encodeURIComponent(p.slug)}`,
    lastmod: p.updated_at,
    image: p.image ? { url: p.image, title: p.title } : null,
  }));
}

export async function loader({ request, params }: Route.LoaderArgs) {
  const origin = getOrigin(request);
  const productPage = SITEMAP_PRODUCTS_FILE.exec(params.file)?.[1];

  if (productPage) {
    const urls = await productUrls(Number(productPage));
    if (urls.length === 0) throw new Response("Not Found", { status: 404 });
    return xmlResponse(renderUrlSet(origin, urls));
  }
  if (params.file === SITEMAP_CORE_FILE || params.file === SITEMAP_BLOG_FILE) {
    const { data: entries } = await getSitemapEntries();
    const urls = params.file === SITEMAP_CORE_FILE ? coreUrls(entries) : [{ path: BLOG_PATH }, ...toUrls(entries.articles, BLOG_PATH)];
    return xmlResponse(renderUrlSet(origin, urls));
  }
  throw new Response("Not Found", { status: 404 });
}
