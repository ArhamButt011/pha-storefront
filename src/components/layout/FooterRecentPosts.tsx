import { Link } from "react-router-dom";
import { BLOG_PATH } from "@/constants/seo";
import { ARTICLE_FALLBACK_IMAGE } from "@/constants/storefront";
import { useRecentArticles } from "@/hooks/useRecentArticles";
import { formatDate } from "@/utils/format";

const FOOTER_POSTS_COUNT = 2;

/** Footer column of the latest articles with accent-framed thumbnails. */
export function FooterRecentPosts() {
  const articles = useRecentArticles(FOOTER_POSTS_COUNT);

  return (
    <div>
      <h4 className="mb-7 font-display text-card font-bold text-ink-fg">Recent Post</h4>
      {articles.length === 0 ? (
        <Link to={BLOG_PATH} className="font-semibold text-ink-subtle transition-colors hover:text-accent">
          Visit our blog
        </Link>
      ) : (
        <ul className="space-y-4">
          {articles.map((a) => (
            <li key={a._id}>
              <Link to={`${BLOG_PATH}/${a.slug}`} className="group flex items-center gap-4">
                <span className="h-21 w-21 shrink-0 overflow-hidden rounded-lg border-2 border-accent">
                  <img src={a.cover_image || ARTICLE_FALLBACK_IMAGE} alt="" loading="lazy" className="h-full w-full object-cover" />
                </span>
                <span>
                  <span className="block font-medium text-accent uppercase">{formatDate(a.published_at)}</span>
                  <span className="mt-1 line-clamp-2 font-bold text-ink-fg transition-colors group-hover:text-accent">
                    {a.title}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
