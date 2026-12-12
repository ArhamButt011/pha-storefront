import { Link } from "react-router-dom";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/ProductCard";
import { categoryPath } from "@/utils/shopPaths";
import type { Product } from "@/data/products";

export interface SimilarItemsProps {
  // Fetched by the product loader, so the links are in the server HTML.
  products: Product[];
  categorySlug?: string;
  categoryTitle?: string;
}

export function SimilarItems({ products, categorySlug, categoryTitle }: SimilarItemsProps) {
  if (products.length === 0) return null;

  return (
    <section className="mt-20 border-t border-border pt-16">
      <SectionHeading
        eyebrow="Related products"
        title="Similar Parts"
        className="mb-10"
        action={
          categorySlug && (
            <Button asChild variant="dark" size="sm">
              <Link to={categoryPath(categorySlug)}>See all{categoryTitle ? ` in ${categoryTitle}` : ""}</Link>
            </Button>
          )
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
