/** Placeholder matching CategoryCard: photo plus ink caption bar. */
export function CategoryCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg bg-ink">
      <div className="aspect-[1.15] animate-pulse bg-ink-2" />
      <div className="flex items-center justify-between gap-3 px-4 py-4">
        <div className="h-5 w-2/3 animate-pulse rounded-sm bg-ink-3" />
        <div className="h-8 w-8 shrink-0 animate-pulse rounded-full bg-ink-3" />
      </div>
    </div>
  );
}
