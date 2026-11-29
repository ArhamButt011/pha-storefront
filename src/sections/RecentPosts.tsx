import { ArticleCard } from "@/components/blog/ArticleCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import type { ArticleCard as ArticleCardData } from "@/types/seo";

/** Latest blog articles as wide cards; hidden until something is published. */
export function RecentPosts({ articles }: { articles: ArticleCardData[] }) {
  const headRef = useScrollReveal<HTMLDivElement>(0.2);
  const gridRef = useScrollReveal<HTMLDivElement>(0.1);

  if (!articles.length) return null;

  return (
    <section className="bg-bg-2 py-28">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <div ref={headRef} className="reveal">
          <SectionHeading align="center" eyebrow="Latest news" title="Recent Blog Post" />
        </div>
        <div ref={gridRef} className="stagger mt-12 grid gap-6 lg:grid-cols-2">
          {articles.map((a) => (
            <ArticleCard key={a._id} article={a} layout="horizontal" />
          ))}
        </div>
      </div>
    </section>
  );
}
