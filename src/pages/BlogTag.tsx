import type { Route } from "./+types/BlogTag";
import { BlogListingView } from "@/components/blog/BlogListingView";
import { loadArticleListing, pageSuffix, tagPath } from "@/lib/blog";
import { redirectOrNotFound } from "@/lib/redirects";
import { buildMeta, getLayoutSeo, templateMeta } from "@/lib/seo";
import { BLOG_TAG_MIN_INDEXABLE } from "@/constants/seo";

export async function loader({ request, params }: Route.LoaderArgs) {
  const tag = params.tag;
  const listing = await loadArticleListing(request, tag);
  // An unknown tag is a dead URL, not an empty page Google should index.
  if (!listing.articles.total) await redirectOrNotFound(request);
  return { ...listing, tag };
}

export function meta({ data, matches }: Route.MetaArgs) {
  if (!data) return [];
  const page = data.articles.page;
  const auto = templateMeta(getLayoutSeo(matches).seo, "blog_tag", { tag: data.tag });
  return buildMeta(matches, {
    title: `${data.tag} articles${page > 1 ? `, page ${page}` : ""}`,
    autoTitle: page > 1 ? undefined : auto.title,
    autoDescription: auto.description,
    path: `${tagPath(data.tag)}${pageSuffix(page)}`,
    // A tag with a post or two is a thin near-copy of those posts.
    seo: data.articles.total < BLOG_TAG_MIN_INDEXABLE ? { noindex: true } : null,
  });
}

export default function BlogTag({ loaderData }: Route.ComponentProps) {
  const { tag, articles, tags } = loaderData;
  return (
    <BlogListingView
      heading={tag}
      intro={`${articles.total} ${articles.total === 1 ? "article" : "articles"} tagged ${tag}.`}
      articles={articles}
      tags={tags}
      activeTag={tag}
    />
  );
}
