import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { shopCategoryHref } from "@/utils/featuredCollections";
import type { FeaturedCollectionLink } from "@/types/category";

export function CollectionCard({ collection }: { collection: FeaturedCollectionLink }) {
  return (
    <Link
      to={shopCategoryHref(collection.categoryId)}
      className="product-card shine group relative block h-64 overflow-hidden rounded-lg sm:h-80"
    >
      <img src={collection.img} alt={collection.title} className="card-img h-full w-full object-cover" loading="lazy" />
      {/* Scrim keeps white text legible over any photo. */}
      <div className="absolute inset-0 bg-gradient-to-t from-scrim/90 via-scrim/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-7">
        <h3 className="font-display text-3xl font-bold text-on-media">{collection.title}</h3>
        <p className="mt-1.5 max-w-md text-sm text-on-media/80">{collection.description}</p>
        <span className="btn-notch mt-5 inline-flex items-center gap-1.5 bg-accent px-5 py-2.5 font-display text-sm font-bold text-accent-fg uppercase transition-colors group-hover:bg-on-media group-hover:text-media-ink">
          Shop now <Plus className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
