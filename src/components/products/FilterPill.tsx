import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface FilterPillProps {
  label: string;
  onRemove: () => void;
}

/** Removable chip for one applied shop filter. */
export function FilterPill({ label, onRemove }: FilterPillProps) {
  return (
    <div className="flex shrink-0 items-center gap-1.5 rounded-sm border border-border bg-bg py-1 pr-1 pl-3 font-display text-sm font-semibold tracking-wide text-fg uppercase">
      <span className="max-w-56 truncate">{label}</span>
      <Button
        variant="ghost"
        size="icon"
        onClick={onRemove}
        className="h-7 w-7 text-fg-muted hover:text-danger"
        aria-label={`Remove ${label} filter`}
      >
        <X className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}
