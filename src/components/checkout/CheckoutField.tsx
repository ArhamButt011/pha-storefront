import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface CheckoutFieldProps {
  label: ReactNode;
  htmlFor?: string;
  // Shown under the control in red; the control should set aria-invalid.
  error?: string;
  className?: string;
  children: ReactNode;
}

/** Display-font uppercase label stacked over a form control. */
export function CheckoutField({ label, htmlFor, error, className, children }: CheckoutFieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <label
        htmlFor={htmlFor}
        className={cn("block font-display text-sm font-semibold uppercase tracking-wide", error ? "text-danger" : "text-fg")}
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={htmlFor ? `${htmlFor}-error` : undefined} className="text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
