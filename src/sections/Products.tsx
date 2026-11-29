import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { useVehicle } from "@/context/VehicleContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import type { Product } from "@/data/products";

// Data comes from Home's SSR loader, so this only renders what it's given.
export function Products({ products }: { products: Product[] }) {
  const headRef = useScrollReveal<HTMLDivElement>(0.2);
  const gridRef = useScrollReveal<HTMLDivElement>(0.1);
  const { setVehicle } = useVehicle();

  if (!products.length) return null;

  return (
    <section id="products" className="bg-bg-2 py-28">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <div ref={headRef} className="reveal">
          <SectionHeading align="center" eyebrow="Latest arrivals" title="Featured Parts In Stock" />
        </div>

        <div ref={gridRef} className="stagger mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button asChild variant="dark">
            <Link to="/shop" onClick={() => setVehicle(null)}>
              Shop All Parts <Plus className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
