import type { Appearance, Stripe } from "@stripe/stripe-js";

// Per-store key from create-intent; dynamic import keeps Stripe out of SSR.
const stripeInstances = new Map<string, Promise<Stripe | null>>();

export function getStripe(publishableKey: string) {
  if (!stripeInstances.has(publishableKey)) {
    stripeInstances.set(
      publishableKey,
      import("@stripe/stripe-js").then(({ loadStripe }) => loadStripe(publishableKey)),
    );
  }
  return stripeInstances.get(publishableKey)!;
}

// Stripe's iframe can't read our CSS variables, so resolve them to colours.
function token(name: string, fallback: string) {
  if (typeof document === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();
  return value ? `hsl(${value})` : fallback;
}

/** Payment Element theme matching the storefront's tokens and fonts. */
export function stripeAppearance(): Appearance {
  return {
    theme: "stripe",
    variables: {
      colorPrimary: token("accent", "#c4951c"),
      colorText: token("fg", "#080808"),
      colorTextSecondary: token("fg-muted", "#4c4c4c"),
      colorBackground: token("bg", "#ffffff"),
      colorDanger: token("danger", "#e02424"),
      fontFamily: "Roboto, system-ui, sans-serif",
      borderRadius: "6px",
      spacingUnit: "4px",
    },
    rules: {
      ".AccordionItem": { borderColor: token("border", "#e2ded3"), boxShadow: "none" },
      ".AccordionItem--selected": { borderColor: token("accent", "#c4951c") },
      ".Input": { boxShadow: "none" },
      ".Input:focus": { borderColor: token("accent", "#c4951c") },
    },
  };
}
