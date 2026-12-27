import { Check } from "lucide-react";
import { TechnicalSpecifications } from "@/components/product/TechnicalSpecifications";
import { PartIdentifiers } from "@/components/product/PartIdentifiers";
import { VehicleFitmentTable } from "@/components/product/VehicleFitmentTable";
import type { Product } from "@/types/product";

export function ProductTabs({ product }: { product: Product }) {
  const note = product.engineeringNote;
  const features = product.features;

  return (
    <div>
      <TechnicalSpecifications product={product} />
      <PartIdentifiers product={product} />

      {(note || (features && features.length > 0)) && (
        <div className="mt-14">
          {note && <p className="leading-relaxed text-fg-muted">{note}</p>}
          {features && features.length > 0 && (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-fg-muted">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-accent text-accent-fg">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <VehicleFitmentTable fitments={product.vehicleFitments ?? []} />
    </div>
  );
}
