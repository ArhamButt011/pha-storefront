import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";

interface CheckoutPanelProps {
  title?: ReactNode;
  icon?: LucideIcon;
  // Right-aligned extra beside the title, such as a link.
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** White bordered card with an accent icon tile heading. */
export function CheckoutPanel({ title, icon: Icon, action, className, children }: CheckoutPanelProps) {
  return (
    <section className={cn("rounded-lg border border-border bg-bg p-6 sm:p-8", className)}>
      {title && (
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {Icon && (
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent text-accent-fg">
                <Icon className="h-5 w-5" />
              </span>
            )}
            <h2 className="font-display text-xl font-bold text-fg sm:text-2xl">{title}</h2>
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
