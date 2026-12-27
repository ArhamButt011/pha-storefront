import { cn } from "@/utils/cn";

interface OrderProgressProps {
  steps: string[];
  // Index of the step the order is on.
  current: number;
}

/** A bar per step, filled up to where the order is. */
export function OrderProgress({ steps, current }: OrderProgressProps) {
  return (
    <ol className="grid grid-cols-4 gap-2">
      {steps.map((step, i) => (
        <li key={step} aria-current={i === current ? "step" : undefined}>
          <span className={cn("block h-1.5 rounded-full", i <= current ? "bg-accent" : "bg-bg-3")} />
          <span className={cn("mt-2 block text-xs sm:text-sm", i === current ? "font-semibold text-fg" : "text-fg-muted")}>{step}</span>
        </li>
      ))}
    </ol>
  );
}
