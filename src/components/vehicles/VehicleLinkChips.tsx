import { Link } from "react-router-dom";
import { cn } from "@/utils/cn";

export interface VehicleLinkChip {
  label: string;
  to: string;
  count: number;
}

interface VehicleLinkChipsProps {
  heading: string;
  links: VehicleLinkChip[];
  className?: string;
}

/** Plain crawlable links with part counts, e.g. models of a make. */
export function VehicleLinkChips({ heading, links, className }: VehicleLinkChipsProps) {
  if (links.length === 0) return null;

  return (
    <nav aria-label={heading} className={className}>
      <h2 className="font-display text-xl font-bold text-fg">{heading}</h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className={cn(
                "inline-flex items-center gap-2 rounded-sm border border-border bg-bg px-3 py-1.5 text-sm font-semibold text-fg",
                "transition-colors hover:border-accent hover:text-accent",
              )}
            >
              {link.label}
              <span className="text-fg-muted">{link.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
