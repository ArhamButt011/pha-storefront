// Shop page query param keys.
export const SHOP_FILTER_PARAMS = {
  categories: "categories",
  priceMin: "price_min",
  priceMax: "price_max",
  sort: "sort",
  page: "page",
  stock: "stock",
  search: "search",
  condition: "condition",
  authenticity: "authenticity",
  mpn: "mpn",
  sku: "sku",
} as const;

export const DEFAULT_SORT = "newest";

export type StockFilterValue = "in_stock" | "out_of_stock";

// Mirror the backend's PRODUCT_CONDITION / PRODUCT_AUTHENTICITY enums.
export type ConditionFilterValue = "NEW" | "USED";
export type AuthenticityFilterValue = "Genuine" | "Aftermarket";

// Shared by the search modal's options and the active-filter pills.
export const CONDITION_LABELS: Record<ConditionFilterValue, string> = {
  NEW: "New",
  USED: "Used",
};

export const AUTHENTICITY_LABELS: Record<AuthenticityFilterValue, string> = {
  Genuine: "Genuine",
  Aftermarket: "Aftermarket",
};
