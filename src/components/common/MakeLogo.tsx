import { Link } from "react-router-dom";
import type { StockedMake } from "@/constants/makes";
import { toSlug, vehiclePath } from "@/utils/shopPaths";
import { cn } from "@/utils/cn";

interface MakeLogoProps {
  make: StockedMake;
  // Marquee duplicates are hidden from screen readers and the tab order.
  decorative?: boolean;
  className?: string;
}

/** White make logo (or wordmark) linking to that make's vehicle page. */
export function MakeLogo({ make, decorative = false, className }: MakeLogoProps) {
  return (
    <Link
      to={vehiclePath(toSlug(make.name))}
      aria-hidden={decorative || undefined}
      tabIndex={decorative ? -1 : undefined}
      title={`${make.name} parts`}
      className={cn("flex shrink-0 items-center gap-3 text-ink-fg opacity-80 transition-opacity hover:opacity-100", className)}
    >
      {make.logo ? (
        <>
          <img src={make.logo} alt={`${make.name} parts`} width={56} height={56} loading="lazy" className="h-14 w-14 invert" />
          <span className="font-display text-xl font-bold whitespace-nowrap uppercase">{make.name}</span>
        </>
      ) : (
        <span className="font-display text-3xl font-bold tracking-wider whitespace-nowrap uppercase">{make.name}</span>
      )}
    </Link>
  );
}
