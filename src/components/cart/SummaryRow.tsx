import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface SummaryRowProps {
  label: ReactNode;
  children: ReactNode;
  // "ink" for rows inside the dark summary panels.
  tone?: "light" | "ink";
  className?: string;
}

/** Label/value line in an order summary or invoice totals block. */
export function SummaryRow({ label, children, tone = "light", className }: SummaryRowProps) {
  const ink = tone === "ink";
  return (
    <div className={cn("flex items-center justify-between gap-4 text-sm", className)}>
      <span className={ink ? "text-ink-muted" : "text-fg-muted"}>{label}</span>
      <span className={cn("text-right font-semibold", ink ? "text-ink-fg" : "text-fg")}>{children}</span>
    </div>
  );
}
