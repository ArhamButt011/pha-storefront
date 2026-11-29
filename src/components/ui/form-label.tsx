import * as React from "react";
import { cn } from "@/utils/cn";

export type FormLabelProps = React.LabelHTMLAttributes<HTMLLabelElement> & {
  required?: boolean;
};

/** Small uppercase display label for a form field. */
export const FormLabel = React.forwardRef<HTMLLabelElement, FormLabelProps>(
  function FormLabel({ className, required, children, ...props }, ref) {
    return (
      <label
        ref={ref}
        className={cn("block font-display text-sm font-bold tracking-wide text-fg uppercase", className)}
        {...props}
      >
        {children}
        {required && <span className="ml-0.5 text-accent">*</span>}
      </label>
    );
  },
);
