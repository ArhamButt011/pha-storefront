import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetBody, SheetContent, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { FilterSidebar, type FilterSidebarProps } from "@/components/products/FilterSidebar";
import { cn } from "@/utils/cn";

interface MobileFilterSheetProps extends FilterSidebarProps {
  // Filters differing from their default; badges the trigger.
  activeCount: number;
  resultCount: number;
}

/** Phone/tablet filters: a trigger that opens the sidebar in a sheet. */
export function MobileFilterSheet({ activeCount, resultCount, className, ...filters }: MobileFilterSheetProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <Button
        variant="bare"
        type="button"
        onClick={() => setOpen(true)}
        aria-label={activeCount ? `Filters, ${activeCount} applied` : "Filters"}
        className={cn(
          "inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-md border bg-bg px-4 font-display text-sm font-semibold tracking-wide text-fg uppercase transition-colors hover:border-accent",
          activeCount ? "border-accent" : "border-border",
          className,
        )}
      >
        <SlidersHorizontal className="h-4 w-4" />
        Filters
        {activeCount > 0 && (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-accent-fg">
            {activeCount}
          </span>
        )}
      </Button>

      <SheetContent aria-describedby={undefined}>
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
        </SheetHeader>
        <SheetBody>
          <FilterSidebar {...filters} hideClearButton className="space-y-4 lg:w-full" />
        </SheetBody>
        <SheetFooter>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="px-4"
            disabled={!activeCount}
            onClick={filters.onClearAll}
          >
            Clear all
          </Button>
          <Button type="button" size="sm" className="flex-1" onClick={() => setOpen(false)}>
            Show {resultCount} {resultCount === 1 ? "part" : "parts"}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
