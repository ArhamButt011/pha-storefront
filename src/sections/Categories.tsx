import { CategoryCard } from "@/components/categories/CategoryCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import type { CategoryWithImage } from "@/types/category";

// Data comes from Home's SSR loader, so there is no loading state here.
export function Categories({ categories }: { categories: CategoryWithImage[] }) {
  const headRef = useScrollReveal<HTMLDivElement>(0.2);
  const gridRef = useScrollReveal<HTMLDivElement>(0.1);

  return (
    <section id="categories" className="py-28">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <div ref={headRef} className="reveal">
          <SectionHeading align="center" eyebrow="Our departments" title="Shop By Category" />
        </div>
        <div ref={gridRef} className="stagger mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <CategoryCard key={c._id} category={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
