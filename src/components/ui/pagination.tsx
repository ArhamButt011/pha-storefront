import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ButtonVariant } from "@/components/ui/button-styles";
import { cn } from "@/utils/cn";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  // Page URL; when given, pages render as real links crawlers can follow.
  getHref?: (page: number) => string;
  className?: string;
}

function getPageList(current: number, total: number): (number | "ellipsis")[] {
  const siblings: number[] = [];
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
    siblings.push(i);
  }

  const pages: (number | "ellipsis")[] = [1];
  if (siblings[0] > 2) pages.push("ellipsis");
  pages.push(...siblings);
  if (siblings[siblings.length - 1] < total - 1) pages.push("ellipsis");
  if (total > 1) pages.push(total);
  return pages;
}

interface PageControlProps {
  target: number;
  disabled?: boolean;
  variant: ButtonVariant;
  getHref?: (page: number) => string;
  onPageChange: (page: number) => void;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
  "aria-current"?: "page";
}

function PageControl({ target, disabled, variant, getHref, onPageChange, className, children, ...aria }: PageControlProps) {
  if (getHref && !disabled) {
    return (
      <Button asChild variant={variant} size="icon" className={className}>
        <Link
          to={getHref(target)}
          {...aria}
          onClick={(e) => {
            e.preventDefault();
            onPageChange(target);
          }}
        >
          {children}
        </Link>
      </Button>
    );
  }
  return (
    <Button type="button" variant={variant} size="icon" disabled={disabled} onClick={() => onPageChange(target)} className={className} {...aria}>
      {children}
    </Button>
  );
}

export function Pagination({ page, totalPages, onPageChange, getHref, className }: PaginationProps) {
  if (totalPages <= 1) return null;
  const pages = getPageList(page, totalPages);
  const shared = { getHref, onPageChange };

  return (
    <nav className={cn("flex flex-wrap items-center justify-center gap-2", className)} aria-label="Pagination">
      <PageControl {...shared} target={page - 1} disabled={page <= 1} variant="dark" aria-label="Previous page">
        <ChevronLeft className="h-4 w-4" />
      </PageControl>

      {pages.map((p, i) =>
        p === "ellipsis" ? (
          <span key={`ellipsis-${i}`} className="px-1 font-display font-bold text-fg-muted">
            …
          </span>
        ) : (
          <PageControl
            key={p}
            {...shared}
            target={p}
            variant={p === page ? "primary" : "outline"}
            aria-current={p === page ? "page" : undefined}
            className={cn("text-base", p !== page && "bg-bg")}
          >
            {p}
          </PageControl>
        ),
      )}

      <PageControl {...shared} target={page + 1} disabled={page >= totalPages} variant="dark" aria-label="Next page">
        <ChevronRight className="h-4 w-4" />
      </PageControl>
    </nav>
  );
}
