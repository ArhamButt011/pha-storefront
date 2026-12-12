import { Link } from "react-router-dom";
import { vehiclePath } from "@/utils/shopPaths";
import type { VehicleLanding } from "@/types/seo";

// Top models listed on each card; the make page lists the rest.
const MODELS_SHOWN = 6;

/** One make on /parts: its page plus links to its busiest models. */
export function VehicleMakeCard({ vehicle }: { vehicle: VehicleLanding }) {
  const models = vehicle.models.slice(0, MODELS_SHOWN);

  return (
    <article className="flex flex-col rounded-lg border border-border bg-bg p-6 shadow-soft">
      <h2 className="font-display text-2xl font-bold text-fg">
        <Link to={vehiclePath(vehicle.slug)} className="transition-colors hover:text-accent">
          {vehicle.make} parts
        </Link>
      </h2>
      <p className="mt-1 text-sm text-fg-muted">
        {vehicle.count} {vehicle.count === 1 ? "part" : "parts"}
      </p>
      {models.length > 0 && (
        <ul className="mt-4 space-y-1.5 text-sm">
          {models.map((m) => (
            <li key={m.slug}>
              <Link to={vehiclePath(vehicle.slug, m.slug)} className="text-fg transition-colors hover:text-accent">
                {vehicle.make} {m.model} <span className="text-fg-muted">({m.count})</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
