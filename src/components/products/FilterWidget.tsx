import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface FilterWidgetProps {
  title: string;
  children: ReactNode;
  className?: string;
}

/** Beige sidebar block with a display heading and short accent rule. */
export function FilterWidget({ title, children, className }: FilterWidgetProps) {
  return (
    <section className={cn("rounded-lg bg-bg-2 p-6", className)}>
      <h3 className="font-display text-xl font-bold text-fg">{title}</h3>
      <div className="mt-2 mb-5 h-0.5 w-10 bg-accent" />
      {children}
    </section>
  );
}
