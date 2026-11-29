/** Display heading with a short accent rule for product detail sections. */
export function DetailHeading({ title }: { title: string }) {
  return (
    <div>
      <h3 className="font-display text-2xl font-bold text-fg sm:text-3xl">{title}</h3>
      <div className="mt-2 h-0.5 w-12 bg-accent" />
    </div>
  );
}
