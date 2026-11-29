import { Check } from "lucide-react";
import { cn } from "@/utils/cn";
import { padTwo } from "@/utils/format";
import { CHECKOUT_STEPS } from "@/constants/checkout";

export function CheckoutStepper({ currentStep }: { currentStep: number }) {
  return (
    <ol className="flex items-start justify-center">
      {CHECKOUT_STEPS.map((step, i) => {
        const num = i + 1;
        const isActive = num === currentStep;
        const isDone = num < currentStep;
        return (
          <li key={step} className="flex items-start">
            <div className="flex flex-col items-center gap-2.5">
              <span
                aria-current={isActive ? "step" : undefined}
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-md font-display text-lg font-bold transition-colors",
                  isActive && "bg-accent text-accent-fg shadow-soft",
                  isDone && "bg-ink text-ink-fg",
                  !isActive && !isDone && "border border-border bg-bg-2 text-fg-muted",
                )}
              >
                {isDone ? <Check className="h-5 w-5" /> : padTwo(num)}
              </span>
              <span
                className={cn(
                  "font-display text-sm font-semibold uppercase tracking-wide",
                  isActive || isDone ? "text-fg" : "text-fg-muted",
                )}
              >
                {step}
              </span>
            </div>
            {i < CHECKOUT_STEPS.length - 1 && (
              <span
                aria-hidden
                className={cn("mx-3 mt-6 h-0.5 w-10 sm:mx-5 sm:w-24", isDone ? "bg-accent" : "bg-border")}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
