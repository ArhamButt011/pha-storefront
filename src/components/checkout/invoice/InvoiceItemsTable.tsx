import { formatCurrency } from "@/utils/currency";

export interface InvoiceItem {
  sku: string | null;
  name: string;
  quantity: number;
  unitPrice: number; // dollars
}

export function InvoiceItemsTable({ items }: { items: InvoiceItem[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-bg">
      <table className="w-full min-w-xl text-left text-sm">
        <thead>
          <tr className="bg-ink font-display text-sm uppercase tracking-wide text-ink-fg print:bg-bg-2 print:text-fg">
            <th className="px-5 py-3.5 font-semibold">SKU</th>
            <th className="px-5 py-3.5 font-semibold">Description</th>
            <th className="px-5 py-3.5 text-right font-semibold">Qty</th>
            <th className="px-5 py-3.5 text-right font-semibold">Unit Price</th>
            <th className="px-5 py-3.5 text-right font-semibold">Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={item.sku ?? i} className="border-b border-border last:border-0 even:bg-bg-2">
              <td className="px-5 py-4 font-display font-semibold text-accent">{item.sku ?? "—"}</td>
              <td className="px-5 py-4">
                <p className="max-w-72 break-words font-semibold text-fg">{item.name}</p>
              </td>
              <td className="px-5 py-4 text-right text-fg-muted">{item.quantity}</td>
              <td className="px-5 py-4 text-right text-fg-muted">{formatCurrency(item.unitPrice)}</td>
              <td className="px-5 py-4 text-right font-display text-base font-bold text-fg">
                {formatCurrency(item.unitPrice * item.quantity)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
