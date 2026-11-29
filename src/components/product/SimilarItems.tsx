import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductGridSkeleton } from "@/components/products/ProductGridSkeleton";
import { getProducts } from "@/lib/api/product";
import { mapApiProductToProduct } from "@/utils/mapApiProduct";
import type { Product } from "@/data/products";

const SIMILAR_ITEMS_LIMIT = 4;

export interface SimilarItemsProps {
  categoryId?: string;
  categoryTitle?: string;
  excludeProductId: string;
}

// Filter by categoryId: the API ignores slugs and would return any products.
export function SimilarItems({ categoryId, categoryTitle, excludeProductId }: SimilarItemsProps) {
  const [products, setProducts] = useState<Product[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    setProducts(null);

    if (!categoryId) {
      setProducts([]);
      return;
    }

    getProducts({ categories: categoryId, limit: SIMILAR_ITEMS_LIMIT })
      .then((res) => {
        if (cancelled) return;
        const mapped = res.data.items
          .map(mapApiProductToProduct)
          .filter((p) => p.id !== excludeProductId);
        setProducts(mapped);
      })
      .catch((err) => {
        if (!cancelled) setProducts([]);
        console.error(err);
      });

    return () => {
      cancelled = true;
    };
  }, [categoryId, excludeProductId]);

  if (products !== null && products.length === 0) return null;

  return (
    <section className="mt-20 border-t border-border pt-16">
      <SectionHeading
        eyebrow="Related products"
        title="Similar Parts"
        className="mb-10"
        action={
          categoryId && (
            <Button asChild variant="dark" size="sm">
              <Link to={`/shop/${categoryId}`}>See all{categoryTitle ? ` in ${categoryTitle}` : ""}</Link>
            </Button>
          )
        }
      />

      {products === null ? (
        <ProductGridSkeleton count={SIMILAR_ITEMS_LIMIT} className="sm:grid-cols-2 xl:grid-cols-4" />
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
