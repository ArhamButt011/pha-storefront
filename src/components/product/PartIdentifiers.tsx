import { DetailHeading } from "@/components/product/DetailHeading";
import { SpecCell } from "@/components/product/SpecCell";
import type { Product } from "@/data/products";

// Lookup numbers for finding the exact part, kept apart from what it is.
export function PartIdentifiers({ product }: { product: Product }) {
  const superseded = product.supersededPartNumbers ?? [];
  const hasAnyIdentifier = Boolean(product.sku || product.mpn || superseded.length > 0);
  if (!hasAnyIdentifier) return null;

  return (
    <div className="mt-14">
      <DetailHeading title="Part Identifiers" />

      <div className="mt-6 rounded-lg bg-bg-2 px-6">
        <div className="grid grid-cols-1 gap-x-6 py-2 sm:grid-cols-2 lg:grid-cols-3">
          {product.sku && <SpecCell label="Stock Number (SKU)" value={product.sku} />}
          {product.mpn && <SpecCell label="Manufacturer Part Number (MPN)" value={product.mpn} />}
          {superseded.length > 0 && (
            <SpecCell label="Superseded Part Number(s)" value={superseded.join(", ")} />
          )}
        </div>
      </div>
    </div>
  );
}
