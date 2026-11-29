export interface InvoiceAddress {
  fullName: string;
  address: string;
  suburb: string;
  state: string;
  postcode: string;
  country: string;
}

export function InvoiceAddressCard({ label, address }: { label: string; address: InvoiceAddress }) {
  return (
    <div className="rounded-lg border border-border border-t-4 border-t-accent bg-bg p-6">
      <p className="font-display text-sm font-semibold uppercase tracking-wide text-accent">{label}</p>
      <div className="mt-2 text-sm leading-relaxed text-fg">
        <p className="font-display text-lg font-bold">{address.fullName}</p>
        <p className="text-fg-muted">{address.address}</p>
        <p className="text-fg-muted">
          {address.suburb}, {address.state} {address.postcode}
        </p>
        <p className="text-fg-muted">{address.country}</p>
      </div>
    </div>
  );
}
