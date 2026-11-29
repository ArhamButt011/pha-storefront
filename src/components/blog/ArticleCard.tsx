import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { BLOG_PATH } from "@/constants/seo";
import { ARTICLE_FALLBACK_IMAGE } from "@/constants/storefront";
import type { ArticleCard as ArticleCardData } from "@/types/seo";
import { cn } from "@/utils/cn";

interface ArticleCardProps {
  article: ArticleCardData;
  // "horizontal" puts the photo beside the text from md up.
  layout?: "stacked" | "horizontal";
}

function DateBadge({ iso }: { iso: string }) {
  const date = new Date(iso);
  return (
    <span className="absolute top-6 left-6 flex h-20 w-18 flex-col items-center justify-center rounded-lg border-2 border-bg bg-accent font-display leading-none font-bold text-accent-fg">
      <span className="text-3xl">{date.getDate()}</span>
      <span className="mt-1 text-base uppercase">{date.toLocaleDateString("en-AU", { month: "short" })}</span>
    </span>
  );
}

/** Dated cover, tag, title, excerpt and a "Read more" link. */
export function ArticleCard({ article, layout = "stacked" }: ArticleCardProps) {
  const href = `${BLOG_PATH}/${article.slug}`;
  const horizontal = layout === "horizontal";

  return (
    <article
      className={cn(
        "group flex flex-col gap-6 rounded-xl bg-bg p-4 shadow-soft transition-transform duration-300 hover:-translate-y-1",
        horizontal && "md:flex-row",
      )}
    >
      <Link
        to={href}
        className={cn("relative block shrink-0 overflow-hidden rounded-lg bg-bg-3", horizontal ? "aspect-video md:aspect-auto md:h-82 md:w-65" : "aspect-video")}
      >
        <img
          src={article.cover_image || ARTICLE_FALLBACK_IMAGE}
          alt={article.cover_alt || article.title}
          loading="lazy"
          className="h-full min-h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <DateBadge iso={article.published_at} />
      </Link>

      <div className="flex flex-1 flex-col px-1 pt-5 pb-3 md:pr-4">
        <div className="flex flex-wrap items-center gap-3">
          {article.tags[0] && (
            <span className="rounded-sm border border-border px-4 py-0.5 font-bold text-accent uppercase">{article.tags[0]}</span>
          )}
          <span className="text-fg-muted">
            {article.author_name ? (
              <>
                <span className="font-semibold text-fg">By</span> {article.author_name}
              </>
            ) : (
              `${article.reading_minutes} min read`
            )}
          </span>
        </div>
        <h2 className="mt-6 font-display text-card font-bold text-fg">
          <Link to={href} className="transition-colors hover:text-accent">
            {article.title}
          </Link>
        </h2>
        {article.excerpt && <p className="mt-5 line-clamp-3 leading-relaxed text-fg-muted">{article.excerpt}</p>}
        <Link to={href} className="mt-auto flex items-center gap-3 pt-8 font-display text-xl font-bold text-fg hover:text-accent">
          Read More
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-ink-fg transition-colors group-hover:bg-accent group-hover:text-accent-fg">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </article>
  );
}
