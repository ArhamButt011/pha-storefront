import { ShieldCheck } from "lucide-react";
import { DetailHeading } from "@/components/product/DetailHeading";
import { SpecCell } from "@/components/product/SpecCell";
import type { Product } from "@/types/product";

const LABEL = "font-display text-sm font-semibold tracking-wide text-fg-muted uppercase";

interface SpecRow {
  label: string;
  value: string;
}

export function TechnicalSpecifications({ product }: { product: Product }) {
  const rows: [SpecRow, SpecRow][] = [
    [
      { label: "Make", value: product.make ?? product.brand },
      { label: "Model", value: product.model ?? "—" },
    ],
    [
      { label: "Series", value: product.model_code ?? "—" },
      {
        label: "Year",
        value:
          product.year_from && product.year_to
            ? product.year_from === product.year_to
              ? `${product.year_from}`
              : `${product.year_from} – ${product.year_to}`
            : product.year_from
              ? `${product.year_from} – Present`
              : "—",
      },
    ],
    [
      { label: "Authenticity", value: product.authenticity ?? "Genuine" },
      { label: "Condition", value: product.condition ?? "New" },
    ],
  ];

  return (
    <div>
      <DetailHeading title="Product Details" />

      <div className="mt-6">
        <div className="divide-y divide-border rounded-lg bg-bg-2 px-6">
          {rows.map(([left, right], i) => (
            <div key={i} className="grid grid-cols-2 gap-6">
              <SpecCell {...left} />
              <SpecCell {...right} />
            </div>
          ))}

          {product.productNote && (
            <div className="py-4">
              <p className={LABEL}>Product Note</p>
              <p className="mt-1 text-sm italic leading-relaxed text-fg-muted">{product.productNote}</p>
            </div>
          )}

          {product.conditionNotes && (
            <div className="py-4">
              <p className={LABEL}>Condition Notes</p>
              <p className="mt-1 text-sm leading-relaxed text-fg-muted">{product.conditionNotes}</p>
            </div>
          )}

          {product.specs && product.specs.length > 0 && (
            <div className="grid grid-cols-2 gap-6 py-4">
              {product.specs.map((spec) => (
                <SpecCell key={spec.label} {...spec} />
              ))}
            </div>
          )}

          <div className="flex items-center gap-3 py-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-ink text-accent">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <p>
              <span className={LABEL}>Warranty · </span>
              <span className="font-semibold text-fg">{product.warranty ?? "N/A"}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
