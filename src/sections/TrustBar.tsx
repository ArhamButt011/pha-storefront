import { HOME_TRUST_ITEMS } from "@/constants/home";

/** Four factual service points under the hero, backed by the policies. */
export function TrustBar() {
  return (
    <section aria-label="Why shop with us" className="border-b border-border bg-bg">
      <ul className="mx-auto grid max-w-site grid-cols-1 divide-y divide-border px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-8">
        {HOME_TRUST_ITEMS.map(({ icon: Icon, title, description }) => (
          <li key={title} className="flex items-center gap-4 py-6 lg:px-6 lg:first:pl-0">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
              <Icon className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-display text-lg font-semibold text-fg">{title}</span>
              <span className="block text-sm text-fg-muted">{description}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
