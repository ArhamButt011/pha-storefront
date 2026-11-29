export interface SpecCellProps {
  label: string;
  value: string;
}

/** Label/value cell shared by the spec and part identifier panels. */
export function SpecCell({ label, value }: SpecCellProps) {
  return (
    <div className="py-4">
      <p className="font-display text-sm font-semibold tracking-wide text-fg-muted uppercase">{label}</p>
      <p className="mt-1 font-semibold text-fg">{value}</p>
    </div>
  );
}
