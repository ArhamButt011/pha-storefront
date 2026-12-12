export const PRODUCT_TABS = ["Specifications", "Compatibility", "Installation Guide", "Shipping & Returns"] as const;
export type ProductTab = (typeof PRODUCT_TABS)[number];

export const GENERIC_INSTALLATION_GUIDE =
  "We recommend fitting by a qualified mechanic. If you're unsure whether this part suits your vehicle, call us before you order and we'll help confirm fitment.";

export const GENERIC_SHIPPING_RETURNS =
  "Orders are dispatched from our Melbourne warehouse within 1–2 business days. Returns are accepted within 30 days on unused parts in original packaging — see our full Returns Policy for details.";

// Related parts shown under a product, fetched by its loader.
export const SIMILAR_ITEMS_LIMIT = 4;
