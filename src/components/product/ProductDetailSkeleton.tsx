/** Placeholder matching ProductDetails: ink banner plus gallery and info. */
export function ProductDetailSkeleton() {
  return (
    <>
      <section className="bg-ink pt-36 pb-16 sm:pb-20">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="h-12 w-2/3 animate-pulse rounded-sm bg-ink-3" />
          <div className="mt-5 h-4 w-64 animate-pulse rounded-sm bg-ink-3" />
        </div>
      </section>

      <main className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:gap-14">
          <div className="flex h-104 gap-4 sm:h-120 lg:h-136">
            <div className="flex w-20 shrink-0 flex-col gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="aspect-square animate-pulse rounded-md bg-bg-3" />
              ))}
            </div>
            <div className="flex-1 animate-pulse rounded-lg bg-bg-2" />
          </div>

          <div>
            <div className="h-6 w-24 animate-pulse rounded-sm bg-bg-3" />
            <div className="mt-4 h-9 w-4/5 animate-pulse rounded-sm bg-bg-3" />
            <div className="mt-3 h-4 w-3/5 animate-pulse rounded-sm bg-bg-3" />

            <div className="mt-6 h-10 w-36 animate-pulse rounded-sm bg-bg-3" />

            <div className="mt-6 space-y-3 border-t border-border pt-6">
              <div className="h-4 w-56 animate-pulse rounded-sm bg-bg-3" />
              <div className="h-10 w-48 animate-pulse rounded-sm bg-bg-3" />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="h-14 animate-pulse bg-bg-3" />
              <div className="h-14 animate-pulse bg-bg-3" />
            </div>

            <div className="mt-8 h-48 animate-pulse rounded-lg bg-bg-2" />
          </div>
        </div>
      </main>
    </>
  );
}
