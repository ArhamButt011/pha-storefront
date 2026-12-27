import { useCallback, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LiveSearchResults, type ProductSuggestion } from "./LiveSearchResults";
import { SHOP_FILTER_PARAMS } from "@/constants/shopFilters";
import { cn } from "@/utils/cn";

export interface HeaderSearchBarProps {
  className?: string;
  // Lets a caller (mobile menu, search panel) close once a search navigates.
  onNavigate?: () => void;
  autoFocus?: boolean;
}

/** Live, debounced results under the bar; Enter or "View all" opens /shop. */
export function HeaderSearchBar({ className, onNavigate, autoFocus }: HeaderSearchBarProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  // Delayed close on blur, so a click on a result lands before it unmounts.
  const blurTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const goToShop = useCallback(
    (term: string) => {
      const params = new URLSearchParams();
      if (term.trim()) params.set(SHOP_FILTER_PARAMS.search, term.trim());
      const qs = params.toString();
      navigate(`/shop${qs ? `?${qs}` : ""}`);
    },
    [navigate],
  );

  const closeNow = useCallback(() => {
    clearTimeout(blurTimeout.current);
    setIsOpen(false);
  }, []);

  const handleSelectProduct = useCallback(
    (product: ProductSuggestion) => {
      closeNow();
      setQuery("");
      onNavigate?.();
      navigate(`/product/${product.slug}`);
    },
    [closeNow, navigate, onNavigate],
  );

  const handleViewAll = useCallback(() => {
    closeNow();
    onNavigate?.();
    goToShop(query);
  }, [closeNow, goToShop, query, onNavigate]);

  const handleLeave = useCallback(() => {
    closeNow();
    setQuery("");
    onNavigate?.();
  }, [closeNow, onNavigate]);

  const handleClear = useCallback(() => {
    setQuery("");
    setIsOpen(false);
  }, []);

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      closeNow();
      onNavigate?.();
      goToShop(query);
    } else if (e.key === "Escape") {
      closeNow();
      e.currentTarget.blur();
    }
  }

  return (
    <div className={cn("relative", className)}>
      <div
        className={cn(
          "group relative flex items-center rounded-md border border-border bg-bg shadow-soft transition-all duration-200",
          "hover:border-accent/60",
          "focus-within:border-accent",
        )}
      >
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted transition-colors group-focus-within:text-accent" />
        <Input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            // The input can stay focused after Enter, so focus alone won't reopen.
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onBlur={() => {
            blurTimeout.current = setTimeout(() => setIsOpen(false), 150);
          }}
          onKeyDown={handleKeyDown}
          autoFocus={autoFocus}
          placeholder="Search parts by name, part number or vehicle…"
          aria-label="Search"
          className={cn(
            "truncate rounded-md border-0 bg-transparent py-3 pl-11 text-sm shadow-none",
            "focus:ring-0",
            query ? "pr-9" : "pr-4",
          )}
        />
        {query && (
          <Button
            variant="bare"
            type="button"
            onClick={handleClear}
            onMouseDown={(e) => e.preventDefault()}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-fg-muted transition-colors hover:bg-bg-3 hover:text-fg"
          >
            <X className="h-3.5 w-3.5" />
          </Button>
        )}
      </div>

      {isOpen && (
        <div className="absolute inset-x-0 top-full z-50">
          <LiveSearchResults query={query} onSelectProduct={handleSelectProduct} onViewAll={handleViewAll} onLeave={handleLeave} />
        </div>
      )}
    </div>
  );
}
