import { useEffect, useRef } from "react";
import { HeaderSearchBar } from "@/components/search/HeaderSearchBar";
import { cn } from "@/utils/cn";

interface HeaderSearchPanelProps {
  open: boolean;
  onClose: () => void;
}

// After the fade-in starts; a still-hidden input can't take focus.
const FOCUS_DELAY_MS = 60;

/** Search strip that drops down under the header from the search icon. */
export function HeaderSearchPanel({ open, onClose }: HeaderSearchPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => panelRef.current?.querySelector("input")?.focus(), FOCUS_DELAY_MS);
    return () => window.clearTimeout(id);
  }, [open]);

  return (
    <div
      ref={panelRef}
      className={cn(
        "absolute inset-x-0 top-full border-t border-ink-border bg-ink-2 transition-all duration-300",
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
      )}
    >
      <div className="mx-auto max-w-3xl px-4 py-5 sm:px-6">
        {open && <HeaderSearchBar className="w-full" onNavigate={onClose} />}
      </div>
    </div>
  );
}
