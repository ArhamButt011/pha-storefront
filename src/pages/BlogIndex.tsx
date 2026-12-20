import type { Route } from "./+types/BlogIndex";
import { BlogListingView } from "@/components/blog/BlogListingView";
import { BLOG_PATH } from "@/constants/seo";
import { loadArticleListing, pageSuffix } from "@/lib/blog";
import { buildMeta } from "@/lib/seo";

const HEADING = "Automotive Tips & Insights";
const INTRO = "Explore helpful automotive guides, maintenance tips, parts information and industry updates.";

export async function loader({ request }: Route.LoaderArgs) {
  return loadArticleListing(request);
}

export function meta({ data, matches }: Route.MetaArgs) {
  const page = data?.articles.page ?? 1;
  return buildMeta(matches, {
    title: page > 1 ? `${HEADING}, page ${page}` : HEADING,
    description: INTRO,
    path: `${BLOG_PATH}${pageSuffix(page)}`,
    pageKey: page > 1 ? undefined : "blog",
    // Nothing published yet, or past the last page: no content to index.
    seo: data?.articles.items.length ? null : { noindex: true },
  });
}

export default function BlogIndex({ loaderData }: Route.ComponentProps) {
  return <BlogListingView heading={HEADING} intro={INTRO} articles={loaderData.articles} tags={loaderData.tags} />;
}
