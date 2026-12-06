import * as React from "react";
import { cn } from "@/utils/cn";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input({ className, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full rounded-md border border-border bg-bg px-4 py-3 text-base text-fg shadow-sm sm:text-sm outline-none transition",
          "placeholder:text-fg-muted",
          "focus:border-accent/60 focus:ring-2 focus:ring-accent/20",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "aria-invalid:border-danger aria-invalid:ring-2 aria-invalid:ring-danger/20",
          className,
        )}
        {...props}
      />
    );
  },
);
