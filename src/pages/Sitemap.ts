import type { Route } from "./+types/Sitemap";
import { SITEMAP_BLOG_FILE, SITEMAP_CORE_FILE, SITEMAP_DIR, sitemapProductsFile } from "@/constants/seo";
import { getSitemapEntries } from "@/lib/api/seo";
import { getOrigin } from "@/lib/seo";
import { renderSitemapIndex, xmlResponse } from "@/lib/sitemap";

// An index, so product files can grow past one file's 50,000-URL cap.
export async function loader({ request }: Route.LoaderArgs) {
  const { data: entries } = await getSitemapEntries();
  const files = [
    SITEMAP_CORE_FILE,
    ...(entries.articles.length ? [SITEMAP_BLOG_FILE] : []),
    ...Array.from({ length: entries.product_files }, (_, i) => sitemapProductsFile(i + 1)),
  ];
  return xmlResponse(renderSitemapIndex(getOrigin(request), files.map((f) => `${SITEMAP_DIR}/${f}`)));
}
