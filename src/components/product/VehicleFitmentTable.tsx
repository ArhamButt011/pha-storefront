import { DetailHeading } from "@/components/product/DetailHeading";
import type { VehicleFitmentRow } from "@/data/products";

export function VehicleFitmentTable({ fitments }: { fitments: VehicleFitmentRow[] }) {
  if (fitments.length === 0) return null;

  return (
    <div className="mt-14">
      <DetailHeading title="Vehicle Compatibility" />

      <div className="mt-6 overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-lg text-left text-sm">
          <thead>
            <tr className="bg-ink">
              {["Make", "Model", "Series", "Year Range"].map((h) => (
                <th
                  key={h}
                  className="px-5 py-3.5 font-display text-sm font-semibold tracking-wide text-ink-fg uppercase"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {fitments.map((row, i) => (
              <tr key={i} className="border-b border-border last:border-0 even:bg-bg-2">
                <td className="px-5 py-3.5 font-medium text-fg">{row.make}</td>
                <td className="px-5 py-3.5 text-fg-muted">{row.model}</td>
                <td className="px-5 py-3.5 font-mono text-xs text-fg-muted">{row.series}</td>
                <td className="px-5 py-3.5 text-fg-muted">{row.yearRange}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
