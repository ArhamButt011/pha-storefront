import type { SeoMeta } from "@/types/seo";
import type { AuthenticityFilterValue, ConditionFilterValue, StockFilterValue } from "@/constants/shopFilters";
export interface ApiAttachment {
  _id: string;
  url: string;
  original_name: string | null;
  mime_type: string | null;
  type: "image" | "video" | "file";
  uid: string;
  file_name: string | null;
  // Staff-written; empty means fall back to the product title.
  alt?: string;
  // Original's pixel size and WebP widths; absent until resized.
  width?: number | null;
  height?: number | null;
  srcset?: string | null;
  variants?: ApiAttachmentVariant[];
}

export interface ApiAttachmentVariant {
  width: number;
  file_name: string;
  url: string;
}

export interface ApiCategoryRef {
  _id: string;
  name: string;
  slug: string;
}

export interface ApiVehicle {
  make: string | null;
  model: string | null;
  model_code: string | null;
  year_from: number | null;
  year_to: number | null;
}

export interface ApiListingFitment {
  make: string;
  model: string;
  model_code: string;
  year_from: number | null;
  year_to: number | null;
}

// Public-safe subset of an eBay listing; only on the detail response.
export interface ApiMarketplaceListing {
  platform: string;
  title_override: string | null;
  description_override: string | null;
  price_override: number | null;
  photos: string[];
  condition: string | null;
  condition_notes: string | null;
  warranty: string | null;
  mpn: string | null;
  superseded_part_number: string[];
  authenticity: string | null;
  aspects: Record<string, string>;
  fitment: ApiListingFitment[];
}

// Server-resolved values (override, else product); render as-is. Detail only.
export interface ApiProductDisplay {
  condition: string | null;
  authenticity: string | null;
  warranty: string | null;
  condition_notes: string | null;
  // Same precedence as above and as the Google Merchant feed.
  mpn: string | null;
  vehicle_fitments: ApiVehicle[];
}

// standard: flat rate; calculated: courier quote; pickup: in store only.
export type ShippingMethod = "standard" | "calculated" | "pickup";

export interface ApiProduct {
  seo?: SeoMeta;
  // Set on a same-title twin: the main copy search engines should index.
  canonical_slug?: string | null;
  _id: string;
  title: string;
  slug: string;
  description: string;
  type: string;
  status: string;
  is_published_online: boolean;
  price: number;
  compare_price: number | null;
  cost_price: number | null;
  sku: string | null;
  // Manufacturer part number; `sku` is the internal stock code.
  mpn: string | null;
  barcode?: string | null;
  shipping_cost: number | null;
  shipping_method?: ShippingMethod;
  brand: string | null;
  condition: string;
  authenticity: string | null;
  vehicle: ApiVehicle;
  attachments: ApiAttachment[];
  categories: ApiCategoryRef[];
  tags: string[];
  created_at?: string;
  stock_control: boolean;
  stock_count: number | null;
  stock_status: "in_stock" | "low_stock" | "out_of_stock";
  listings?: ApiMarketplaceListing[];
  display?: ApiProductDisplay;
}

// GET /product/search/suggest: just what the autocomplete renders.
export interface ApiProductSuggestion {
  _id: string;
  title: string;
  slug: string;
  sku: string | null;
  mpn: string | null;
  price: number;
  attachments: ApiAttachment[];
}

export type ApiStockStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface ProductListParams {
  page?: number;
  search?: string;
  categories?: string;
  type?: string;
  limit?: number;
  price_min?: number;
  price_max?: number;
  sort?: string;
  make?: string;
  model?: string;
  model_code?: string;
  year?: string | number;
  stock?: StockFilterValue;
  condition?: ConditionFilterValue;
  authenticity?: AuthenticityFilterValue;
  mpn?: string;
  sku?: string;
  /** Comma-separated product ids. */
  ids?: string;
}

export interface ProductListData {
  items: ApiProduct[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface SuggestProductsData {
  items: ApiProductSuggestion[];
  total: number;
}
