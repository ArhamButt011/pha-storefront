import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";

interface CheckoutStatusMessageProps {
  icon: LucideIcon;
  title: ReactNode;
  tone?: "accent" | "danger";
  spin?: boolean;
  children?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

/** Centred icon tile, heading and actions for loading/empty/error states. */
export function CheckoutStatusMessage({
  icon: Icon,
  title,
  tone = "accent",
  spin = false,
  children,
  actions,
  className,
}: CheckoutStatusMessageProps) {
  return (
    <div className={cn("mx-auto flex max-w-xl flex-col items-center rounded-lg border border-border bg-bg-2 px-6 py-14 text-center", className)}>
      <span
        className={cn(
          "flex h-14 w-14 items-center justify-center rounded-md",
          tone === "danger" ? "bg-danger text-danger-fg" : "bg-accent text-accent-fg",
        )}
      >
        <Icon className={cn("h-6 w-6", spin && "animate-spin")} />
      </span>
      <h2 className="mt-5 font-display text-2xl font-bold text-fg">{title}</h2>
      {children && <div className="mt-2 text-sm leading-relaxed text-fg-muted">{children}</div>}
      {actions && <div className="mt-6 flex flex-wrap justify-center gap-3">{actions}</div>}
    </div>
  );
}
