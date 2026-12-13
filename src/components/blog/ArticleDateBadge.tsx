/** Day and month badge over an article cover. */
export function ArticleDateBadge({ iso }: { iso: string }) {
  const date = new Date(iso);
  return (
    <span className="absolute top-6 left-6 flex h-20 w-18 flex-col items-center justify-center rounded-lg border-2 border-bg bg-accent font-display leading-none font-bold text-accent-fg">
      <span className="text-3xl">{date.getDate()}</span>
      <span className="mt-1 text-base uppercase">{date.toLocaleDateString("en-AU", { month: "short" })}</span>
    </span>
  );
}
