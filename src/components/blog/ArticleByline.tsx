import { CalendarDays, Clock, UserRound } from "lucide-react";
import { formatDate } from "@/utils/format";
import type { ArticleCard } from "@/types/seo";
import { cn } from "@/utils/cn";

interface ArticleBylineProps {
  article: Pick<ArticleCard, "author_name" | "published_at" | "reading_minutes">;
  // "ink" for the dark PageBanner.
  tone?: "light" | "ink";
}

/** Author · date · reading time. */
export function ArticleByline({ article, tone = "light" }: ArticleBylineProps) {
  const ink = tone === "ink";
  const icon = "h-4 w-4 text-accent";

  return (
    <span className={cn("flex flex-wrap items-center gap-x-5 gap-y-2 text-sm", ink ? "text-ink-muted" : "text-fg-muted")}>
      {article.author_name ? (
        <span className="flex items-center gap-1.5">
          <UserRound className={icon} />
          <span className={cn("font-semibold", ink ? "text-ink-fg" : "text-fg")}>{article.author_name}</span>
        </span>
      ) : null}
      <span className="flex items-center gap-1.5">
        <CalendarDays className={icon} />
        <time dateTime={article.published_at}>{formatDate(article.published_at)}</time>
      </span>
      <span className="flex items-center gap-1.5">
        <Clock className={icon} />
        {article.reading_minutes} min read
      </span>
    </span>
  );
}
