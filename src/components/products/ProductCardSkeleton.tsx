/** Placeholder matching ProductCard's layout so the grid doesn't reflow. */
export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-border bg-bg">
      <div className="aspect-[4/3] animate-pulse bg-bg-2" />

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <div className="h-3.5 w-1/3 animate-pulse rounded-sm bg-bg-3" />
        <div className="mt-2.5 mb-4 h-5 w-4/5 animate-pulse rounded-sm bg-bg-3" />

        <div className="mt-auto flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="h-7 w-20 animate-pulse rounded-sm bg-bg-3" />
          <div className="flex shrink-0 items-center gap-2">
            <div className="h-9 w-9 animate-pulse rounded-full bg-bg-3 sm:h-10 sm:w-10" />
            <div className="h-9 w-9 animate-pulse rounded-full bg-bg-3 sm:h-10 sm:w-10" />
          </div>
        </div>

        <div className="mt-3 h-3 w-20 animate-pulse rounded-sm bg-bg-3" />
      </div>
    </div>
  );
}
