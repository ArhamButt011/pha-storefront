import type { SeoMeta } from "@/types/seo";
import type { AuthenticityFilterValue, ConditionFilterValue } from "@/constants/shopFilters";

export interface ApiCategory {
  _id: string;
  description?: string;
  seo?: SeoMeta;
  id: string;
  name: string;
  slug: string;
  parent: string | null;
  sort_order: number;
  product_count: number;
}

export interface CategoryWithImage extends ApiCategory {
  img: string;
}
// Homepage promo tile for one category, matched to it by slug.
export interface FeaturedCollection {
  slug: string;
  title: string;
  description: string;
  img: string;
}

export interface FeaturedCollectionLink extends FeaturedCollection {
  categoryId: string;
}

export interface CategoryMeta {
  slug: string;
  title: string;
  breadcrumbParent: string;
  description: string;
  img: string;
}

// Same filters as ProductListParams, so product_count follows the shop filters.
export interface CategoryListParams {
  limit?: number;
  page?: number;
  // Comma-separated slugs; narrows which categories are listed.
  slugs?: string;
  search?: string;
  price_min?: number;
  price_max?: number;
  make?: string;
  model?: string;
  model_code?: string;
  year?: string | number;
  condition?: ConditionFilterValue;
  authenticity?: AuthenticityFilterValue;
  mpn?: string;
  sku?: string;
}
