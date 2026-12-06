import { cn } from "@/utils/cn";

export interface TabOption {
  value: string;
  label: string;
}

interface TabsProps {
  options: TabOption[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

/** Flat segmented tab strip; the active tab fills with accent. */
export function Tabs({ options, value, onValueChange, className }: TabsProps) {
  return (
    <div role="tablist" className={cn("flex border-l-4 border-accent bg-bg-2", className)}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onValueChange(o.value)}
            className={cn(
              "flex-1 px-2 py-3 text-sm leading-tight font-semibold transition-colors sm:px-3 sm:py-4 sm:text-lg",
              active ? "bg-accent text-accent-fg" : "text-fg-muted hover:text-fg",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
