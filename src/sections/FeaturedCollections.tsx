import { CollectionCard } from "@/components/categories/CollectionCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import type { FeaturedCollectionLink } from "@/types/category";

export function FeaturedCollections({ collections }: { collections: FeaturedCollectionLink[] }) {
  const headRef = useScrollReveal<HTMLDivElement>(0.2);
  const gridRef = useScrollReveal<HTMLDivElement>(0.1);

  if (!collections.length) return null;

  return (
    <section id="collections" className="bg-bg-2 py-24 lg:py-28">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <div ref={headRef} className="reveal">
          <SectionHeading align="center" eyebrow="Featured collections" title="Bundles & Body Kits" />
        </div>

        <div ref={gridRef} className="stagger mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {collections.map((c) => (
            <CollectionCard key={c.slug} collection={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
