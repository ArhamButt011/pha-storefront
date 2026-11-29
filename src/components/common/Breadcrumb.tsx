import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { cn } from "@/utils/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  // "ink" for the dark PageBanner.
  tone?: "light" | "ink";
  className?: string;
}

export function Breadcrumb({ items, tone = "light", className }: BreadcrumbProps) {
  const ink = tone === "ink";

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("flex flex-wrap items-center gap-1.5 text-sm font-medium", ink ? "text-ink-muted" : "text-fg-muted", className)}
    >
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight className={cn("h-3.5 w-3.5", ink ? "text-accent" : "text-fg-muted/60")} />}
          {item.href ? (
            <Link to={item.href} className={cn("transition-colors", ink ? "hover:text-ink-fg" : "hover:text-accent")}>
              {item.label}
            </Link>
          ) : (
            <span className={ink ? "text-accent" : "text-fg"}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
