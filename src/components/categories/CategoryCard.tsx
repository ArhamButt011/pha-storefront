import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { categoryPath } from "@/utils/shopPaths";
import type { CategoryWithImage } from "@/types/category";

/** Photo with a round "+" badge over a separate ink caption box. */
export function CategoryCard({ category }: { category: CategoryWithImage }) {
  return (
    <Link to={categoryPath(category.slug)} className="group flex flex-col gap-2">
      <div className="relative aspect-[1.05] overflow-hidden">
        <img
          src={category.img}
          alt={category.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <span className="absolute right-7 bottom-6 flex h-10 w-10 items-center justify-center rounded-full bg-bg text-fg transition-colors group-hover:bg-accent group-hover:text-accent-fg">
          <Plus className="h-5 w-5" />
        </span>
      </div>
      <div className="bg-ink-2 px-6 py-6 transition-colors group-hover:bg-accent">
        <h3 className="line-clamp-1 font-display text-2xl font-bold text-ink-fg transition-colors group-hover:text-accent-fg">
          {category.name}
        </h3>
        <p className="mt-1.5 text-ink-muted transition-colors group-hover:text-accent-fg">
          {category.product_count > 0 ? `${category.product_count} parts in stock` : "Browse parts"}
        </p>
      </div>
    </Link>
  );
}
