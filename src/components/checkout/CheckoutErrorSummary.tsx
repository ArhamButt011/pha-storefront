import { forwardRef } from "react";
import { AlertCircle } from "lucide-react";
import { checkoutFieldId, type ShippingErrors, type ShippingFieldKey } from "@/utils/checkoutValidation";

interface CheckoutErrorSummaryProps {
  errors: ShippingErrors;
  // A server-side failure, shown above the field list.
  message?: string | null;
}

/** Red box atop the form listing what to fix, each linking to its field. */
export const CheckoutErrorSummary = forwardRef<HTMLDivElement, CheckoutErrorSummaryProps>(function CheckoutErrorSummary(
  { errors, message },
  ref,
) {
  const entries = Object.entries(errors) as [ShippingFieldKey, string][];
  if (!entries.length && !message) return null;

  return (
    <div ref={ref} role="alert" tabIndex={-1} className="rounded-lg border-l-4 border-danger bg-danger/10 p-5 outline-none">
      <p className="flex items-center gap-2 font-display text-lg font-bold text-danger">
        <AlertCircle className="h-5 w-5 shrink-0" />
        {entries.length ? "Please fix the following before continuing" : message}
      </p>
      {entries.length > 0 && (
        <ul className="mt-3 list-disc space-y-1 pl-9 text-sm text-danger">
          {entries.map(([key, text]) => (
            <li key={key}>
              <a href={`#${checkoutFieldId(key)}`} className="underline underline-offset-2 hover:no-underline">
                {text}
              </a>
            </li>
          ))}
        </ul>
      )}
      {entries.length > 0 && message && <p className="mt-3 text-sm font-medium text-danger">{message}</p>}
    </div>
  );
});
