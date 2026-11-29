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
}

export function ResultsHeader({ count, sort, onSortChange }: ResultsHeaderProps) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-bg-2 px-5 py-3">
      <p className="font-display font-semibold tracking-wide text-fg-muted uppercase">
        Showing <span className="font-bold text-accent">{count}</span> Parts
      </p>
      <div className="flex items-center gap-3">
        <span className="font-display text-sm font-semibold tracking-wide text-fg-muted uppercase">Sort By</span>
        <Select
          value={sort}
          onValueChange={onSortChange}
          options={SORT_OPTIONS}
          className="w-52"
          isSearchable={false}
        />
      </div>
    </div>
  );
}
