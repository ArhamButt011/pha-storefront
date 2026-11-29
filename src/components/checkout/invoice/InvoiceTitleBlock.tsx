import { useSeo } from "@/context/SeoContext";
import { useStorefrontContent } from "@/context/StorefrontContentContext";
import { cn } from "@/utils/cn";

interface InvoiceTitleBlockProps {
  invoiceNumber: string;
  orderReference: string;
  date: string;
  isPaid?: boolean;
}

export function InvoiceTitleBlock({ invoiceNumber, orderReference, date, isPaid = true }: InvoiceTitleBlockProps) {
  const formattedDate = new Date(date).toLocaleDateString("en-AU", { year: "numeric", month: "short", day: "numeric" });
  const { company } = useStorefrontContent();
  const { site_name: siteName } = useSeo();
  // Name and ABN come from the dashboard's company settings, never hard-coded.
  const companyName = company?.company_name || siteName;

  return (
    <div className="flex flex-wrap items-start justify-between gap-6 rounded-lg border border-border border-t-4 border-t-accent bg-bg p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <img src="/branding/logo.png" alt={companyName} className="h-14 w-14 shrink-0 rounded-md object-cover" />
        <div>
          <h2 className="font-display text-3xl font-bold text-fg sm:text-4xl">Tax Invoice</h2>
          <p className="mt-1 text-sm text-fg-muted">
            {companyName}
            {company?.abn && <> | ABN {company.abn}</>}
          </p>
        </div>
      </div>

      <div className="sm:text-right">
        <span
          className={cn(
            "inline-block rounded-sm px-3 py-1 font-display text-xs font-bold uppercase tracking-wide",
            isPaid ? "bg-ok text-ok-fg" : "bg-accent text-accent-fg",
          )}
        >
          {isPaid ? "Payment Status: Paid" : "Payment Status: Pending"}
        </span>
        <dl className="mt-3 space-y-1 text-sm">
          <div className="flex items-center gap-2 sm:justify-end">
            <dt className="text-fg-muted">Invoice #</dt>
            <dd className="font-semibold text-fg">{invoiceNumber}</dd>
          </div>
          <div className="flex items-center gap-2 sm:justify-end">
            <dt className="text-fg-muted">Date</dt>
            <dd className="font-semibold text-fg">{formattedDate}</dd>
          </div>
          <div className="flex items-center gap-2 sm:justify-end">
            <dt className="text-fg-muted">Order Ref</dt>
            <dd className="font-semibold text-fg">#{orderReference}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
