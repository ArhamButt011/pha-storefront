import { useEffect, useState } from "react";
import { listArticles } from "@/lib/api/seo";
import type { ArticleCard } from "@/types/seo";

/** Latest articles, fetched client-side; an error just yields an empty list. */
export function useRecentArticles(count: number) {
  const [articles, setArticles] = useState<ArticleCard[]>([]);

  useEffect(() => {
    let cancelled = false;
    listArticles(1)
      .then((res) => {
        if (!cancelled) setArticles(res.data.items.slice(0, count));
      })
      .catch(() => {
        if (!cancelled) setArticles([]);
      });
    return () => {
      cancelled = true;
    };
  }, [count]);

  return articles;
}
