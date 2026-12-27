import { useEffect, useState } from "react";
import { ArrowRight, Loader2, PackageSearch } from "lucide-react";
import { TrackOrderHint } from "@/components/order-tracking/TrackOrderHint";
import { Button } from "@/components/ui/button";
import { getSearchSuggestions } from "@/lib/api/product";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { PLACEHOLDER_IMG } from "@/utils/mapApiProduct";
import { attachmentThumbUrl } from "@/utils/attachmentImage";
import { formatCurrency } from "@/utils/currency";
import type { ApiProductSuggestion } from "@/types/apiProduct";
import { formatProductTitle } from "@/utils/productTitle";

const MIN_QUERY_LENGTH = 1;
const SEARCH_DEBOUNCE_MS = 300;
const MAX_RESULTS = 6;

// Lighter than Product: the suggest endpoint returns only these fields.
export interface ProductSuggestion {
  id: string;
  slug: string;
  title: string;
  img: string;
  sku: string | null;
  mpn: string | null;
  price: number;
}

function toSuggestion(item: ApiProductSuggestion): ProductSuggestion {
  return {
    id: item._id,
    slug: item.slug,
    title: formatProductTitle(item.title),
    img: item.attachments?.[0] ? attachmentThumbUrl(item.attachments[0]) : PLACEHOLDER_IMG,
    sku: item.sku,
    mpn: item.mpn,
    price: item.price,
  };
}

export interface LiveSearchResultsProps {
  query: string;
  onSelectProduct: (product: ProductSuggestion) => void;
  onViewAll: () => void;
  // Closes the results when a link inside them is followed.
  onLeave: () => void;
}

// Typo-tolerant Typesense matches, debounced to spare a request per keystroke.
export function LiveSearchResults({ query, onSelectProduct, onViewAll, onLeave }: LiveSearchResultsProps) {
  const debouncedQuery = useDebouncedValue(query.trim(), SEARCH_DEBOUNCE_MS);
  const [results, setResults] = useState<ProductSuggestion[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (debouncedQuery.length < MIN_QUERY_LENGTH) {
      setResults([]);
      setTotal(0);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    getSearchSuggestions(debouncedQuery, MAX_RESULTS)
      .then((res) => {
        if (cancelled) return;
        setResults(res.data.items.map(toSuggestion));
        setTotal(res.data.total);
      })
      .catch(() => {
        if (cancelled) return;
        setResults([]);
        setTotal(0);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  if (debouncedQuery.length < MIN_QUERY_LENGTH) return null;

  return (
    <div className="mt-2 overflow-hidden rounded-lg border border-border bg-bg shadow-card">
      {loading ? (
        <div className="flex items-center gap-2 px-4 py-4 text-sm text-fg-muted">
          <Loader2 className="h-4 w-4 animate-spin text-accent" />
          Searching…
        </div>
      ) : results.length === 0 ? (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-4 text-sm text-fg-muted">
          <span className="flex min-w-0 items-center gap-2">
            <PackageSearch className="h-4 w-4 shrink-0 text-accent" />
            No parts match &quot;{debouncedQuery}&quot;
          </span>
          <Button type="button" variant="ghost" size="sm" onClick={onViewAll} className="h-auto px-0 text-sm hover:bg-transparent hover:text-accent">
            Request this part
          </Button>
          <TrackOrderHint search={debouncedQuery} onNavigate={onLeave} />
        </div>
      ) : (
        <>
          <p className="border-b border-border bg-bg-2 px-4 py-2 font-display text-xs font-bold tracking-wide text-fg-muted uppercase">
            Matching parts
          </p>
          <ul className="max-h-72 divide-y divide-border overflow-y-auto">
            {results.map((p) => (
              <li key={p.id}>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => onSelectProduct(p)}
                  className="group h-auto w-full justify-start gap-3 rounded-none px-4 py-2.5 text-left font-sans font-normal tracking-normal normal-case"
                >
                  <img src={p.img} alt="" className="h-12 w-12 shrink-0 rounded-md border border-border object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-fg group-hover:text-accent">{p.title}</span>
                    <span className="block truncate text-xs text-fg-muted">
                      {p.sku ? `SKU: ${p.sku}` : p.mpn ? `MPN: ${p.mpn}` : ""}
                    </span>
                  </span>
                  <span className="shrink-0 font-display text-base font-bold text-fg">{formatCurrency(p.price)}</span>
                </Button>
              </li>
            ))}
          </ul>
          {total > results.length && (
            <Button
              type="button"
              variant="dark"
              size="sm"
              onClick={onViewAll}
              className="w-full"
            >
              View all {total} results
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </>
      )}
    </div>
  );
}
