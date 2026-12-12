import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import type { Route } from "./+types/CategoriesGrid";
import { PageBanner } from "@/components/common/PageBanner";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CategoryCard } from "@/components/categories/CategoryCard";
import { CategoryCardSkeleton } from "@/components/categories/CategoryCardSkeleton";
import { IconInput } from "@/components/ui/icon-input";
import { getCategories } from "@/lib/api/categories";
import { getCategoryImage } from "@/lib/categoryImages";
import { buildItemListJsonLd, buildMeta, getOrigin } from "@/lib/seo";
import { JsonLd } from "@/components/common/JsonLd";
import { categoryPath } from "@/utils/shopPaths";
import type { CategoryWithImage } from "@/types/category";

const SEARCH_DEBOUNCE_MS = 400;
const GRID = "grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4";

export async function loader({ request }: Route.LoaderArgs) {
  const res = await getCategories({ limit: 100, page: 1 });
  const categories: CategoryWithImage[] = res.data.items.map((cat, index) => ({
    ...cat,
    img: getCategoryImage(cat.slug, index),
  }));
  return { categories, origin: getOrigin(request) };
}

export function meta({ matches }: Route.MetaArgs) {
  return buildMeta(matches, {
    title: "Shop by Category",
    description: "Browse automotive parts by category, from lighting and exterior parts to engine, suspension and electrical components.",
    path: "/categories",
    pageKey: "categories",
  });
}

export default function CategoriesGrid({ loaderData }: Route.ComponentProps) {
  const [query, setQuery] = useState("");
  // Debounced, so the API is only called once they pause typing.
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [categories, setCategories] = useState<CategoryWithImage[]>(loaderData.categories);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // The loader already fetched the unfiltered list; skip refetching it.
  const skipNextFetch = useRef(true);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query.trim()), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (skipNextFetch.current) {
      skipNextFetch.current = false;
      return;
    }

    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        // The API pages results, so ask for all; search matches server-side.
        const res = await getCategories({
          limit: 100,
          page: 1,
          search: debouncedQuery || undefined,
        });
        if (cancelled) return;

        const withImages: CategoryWithImage[] = res.data.items.map((cat, index) => ({
          ...cat,
          img: getCategoryImage(cat.slug, index),
        }));
        setCategories(withImages);
      } catch (err) {
        if (!cancelled) setError("Failed to load categories. Please try again.");
        console.error(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  return (
    <>
      <PageBanner
        title="Shop by Category"
        breadcrumbs={[{ label: "Shop by Category" }]}
        description="Genuine headlights, taillights, grilles, body panels, suspension and engine parts."
        image={PAGE_BANNER_IMAGES.categories}
      />

      <main className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
        <JsonLd
          data={buildItemListJsonLd(
            loaderData.categories.map((c) => ({ name: c.name, path: categoryPath(c.slug) })),
            loaderData.origin,
          )}
        />
        <SectionHeading
          eyebrow="Browse categories"
          title="Find Parts By System"
          description="Select a category to find parts for your vehicle."
          action={
            <IconInput
              icon={Search}
              placeholder="Search categories…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full sm:w-80"
            />
          }
        />

        <div className="mt-12">
          {loading ? (
            <div className={GRID}>
              {Array.from({ length: 8 }).map((_, i) => (
                <CategoryCardSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-lg bg-bg-2 px-6 py-16 text-center text-fg-muted">{error}</div>
          ) : categories.length > 0 ? (
            <div className={GRID}>
              {categories.map((c) => (
                <CategoryCard key={c._id} category={c} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg bg-bg-2 px-6 py-16 text-center text-fg-muted">
              No categories match "{debouncedQuery}".
            </div>
          )}
        </div>
      </main>
    </>
  );
}
