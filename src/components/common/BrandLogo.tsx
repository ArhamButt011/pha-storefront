import { Link } from "react-router-dom";
import { cn } from "@/utils/cn";

interface BrandLogoProps {
  onClick?: () => void;
  // Hides the wordmark below sm, for tight mobile headers.
  compact?: boolean;
  // Name on one line ("Parts Hub Australia") instead of two stacked lines.
  singleLine?: boolean;
  className?: string;
}

/** Logo mark plus wordmark, for the ink header, drawer and footer. */
export function BrandLogo({ onClick, compact = false, singleLine = false, className }: BrandLogoProps) {
  return (
    <Link to="/" onClick={onClick} className={cn("flex shrink-0 items-center gap-2", className)}>
      <img src="/branding/logo-112.webp" alt="Parts Hub Australia" width={56} height={56} className={cn("object-contain", singleLine ? "h-12 w-12" : "h-14 w-14")} />
      <span
        className={cn(
          "font-display text-xl leading-none font-extrabold tracking-wide text-ink-fg uppercase",
          singleLine && "whitespace-nowrap",
          compact && "hidden sm:block",
        )}
      >
        Parts Hub <span className={cn("text-accent", !singleLine && "block")}>Australia</span>
      </span>
    </Link>
  );
}
