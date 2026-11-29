import { useNavigate, useSearchParams } from "react-router-dom";
import { Newspaper } from "lucide-react";
import type { BreadcrumbItem } from "@/components/common/Breadcrumb";
import { PageBanner } from "@/components/common/PageBanner";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { ArticleTagLinks } from "@/components/blog/ArticleTagLinks";
import { Pagination } from "@/components/ui/pagination";
import { BLOG_PATH } from "@/constants/seo";
import type { ArticlePage, ArticleTagCount } from "@/types/seo";

interface BlogListingViewProps {
  heading: string;
  intro: string;
  articles: ArticlePage;
  tags: ArticleTagCount[];
  activeTag?: string;
}

/** Article grid with tag filters and pagination, for /blog and tag pages. */
export function BlogListingView({ heading, intro, articles, tags, activeTag }: BlogListingViewProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const crumbs: BreadcrumbItem[] = activeTag ? [{ label: "Blog", href: BLOG_PATH }, { label: activeTag }] : [{ label: "Blog" }];

  function goToPage(page: number) {
    const next = new URLSearchParams(searchParams);
    if (page > 1) next.set("page", String(page));
    else next.delete("page");
    const query = next.toString();
    navigate(query ? `?${query}` : ".");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main>
      <PageBanner title={heading} breadcrumbs={crumbs} description={intro} image={PAGE_BANNER_IMAGES.blog} />
      <section className="bg-bg-2">
        <div className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
          <ArticleTagLinks tags={tags.map((t) => t.tag)} active={activeTag} showAll className="mb-10" />

          {articles.items.length ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {articles.items.map((article) => (
                <ArticleCard key={article._id} article={article} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border bg-bg p-12 text-center">
              <Newspaper className="h-10 w-10 text-accent" />
              <p className="font-display text-xl font-bold text-fg">No articles yet</p>
              <p className="text-fg-muted">Check back soon.</p>
            </div>
          )}

          <Pagination page={articles.page} totalPages={articles.totalPages} onPageChange={goToPage} className="mt-12" />
        </div>
      </section>
    </main>
  );
}
