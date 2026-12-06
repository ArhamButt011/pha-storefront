import type { ReactNode } from "react";
import { Select } from "@/components/ui/select";

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest Arrivals" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

interface ResultsHeaderProps {
  count: number;
  sort: string;
  onSortChange: (value: string) => void;
  // Phone filter trigger, shown beside Sort below `lg`.
  filterTrigger?: ReactNode;
}

export function ResultsHeader({ count, sort, onSortChange, filterTrigger }: ResultsHeaderProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-bg-2 px-4 py-3 sm:px-5 lg:mb-8">
      <p className="font-display font-semibold tracking-wide text-fg-muted uppercase">
        Showing <span className="font-bold text-accent">{count}</span> Parts
      </p>
      <div className="flex w-full items-center gap-2 sm:w-auto sm:gap-3">
        {filterTrigger && <div className="lg:hidden">{filterTrigger}</div>}
        <span className="hidden font-display text-sm font-semibold tracking-wide text-fg-muted uppercase sm:inline">
          Sort By
        </span>
        <Select
          value={sort}
          onValueChange={onSortChange}
          options={SORT_OPTIONS}
          className="min-w-0 flex-1 sm:w-52 sm:flex-none"
          isSearchable={false}
        />
      </div>
    </div>
  );
}
