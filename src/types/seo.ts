// Mirrors pha-dashboard's /seo/public/* responses.

export interface SeoMeta {
  meta_title: string;
  meta_description: string;
  og_image: string;
  canonical_url: string;
  noindex: boolean;
}

export type PageMetaKey =
  | "home"
  | "shop"
  | "categories"
  | "bundles"
  | "blog"
  | "parts"
  | "about"
  | "contact"
  | "returns_policy"
  | "shipping_policy";

export type MetaTemplateKey = "product" | "category" | "vehicle" | "blog_tag";

export interface PageMetaOverride {
  meta_title: string;
  meta_description: string;
}

export interface FooterPageLink {
  _id: string;
  title: string;
  slug: string;
}

export interface PublicSeoSettings {
  site_name: string;
  // "%s" is replaced by the page's own title.
  title_template: string;
  default_description: string;
  default_og_image: string;
  google_verification: string;
  bing_verification: string;
  social_profiles: string[];
  robots_disallow: string[];
  meta_keywords: string[];
  page_meta: Record<PageMetaKey, PageMetaOverride>;
  // Staff patterns with {tokens}; blank fields use template_defaults.
  meta_templates: Record<MetaTemplateKey, PageMetaOverride>;
  template_defaults: Record<MetaTemplateKey, PageMetaOverride>;
  footer_pages: FooterPageLink[];
}

export interface ArticleCard {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  cover_image: string;
  cover_alt: string;
  tags: string[];
  author_name: string;
  published_at: string;
  reading_minutes: number;
}

export interface Article extends ArticleCard {
  body_html: string;
  updated_at: string;
  seo: SeoMeta;
  related: ArticleCard[];
}

export interface ArticlePage {
  items: ArticleCard[];
  total: number;
  page: number;
  totalPages: number;
}

export interface ArticleTagCount {
  tag: string;
  count: number;
}

export interface ContentPage {
  _id: string;
  title: string;
  slug: string;
  body_html: string;
  excerpt: string;
  updated_at: string;
  seo: SeoMeta;
}

export interface RedirectTarget {
  to: string;
  status: 301 | 302;
}

export interface SitemapEntry {
  id: string;
  slug: string;
  updated_at: string | null;
}

export interface VehicleModelLanding {
  model: string;
  slug: string;
  count: number;
}

// A make with enough published parts for its own /parts page.
export interface VehicleLanding {
  make: string;
  slug: string;
  count: number;
  models: VehicleModelLanding[];
}

// One "make [model] category" page; a null model covers the whole make.
export interface VehicleCategoryLanding {
  make: string;
  make_slug: string;
  model: string | null;
  model_slug: string | null;
  category_id: string;
  category: string;
  category_slug: string;
  count: number;
}

// Live stock facts behind one listing page's copy.
export interface ListingFacts {
  count: number;
  price_min: number | null;
  price_max: number | null;
  genuine: number;
  aftermarket: number;
  used: number;
  year_from: number | null;
  year_to: number | null;
  series: string[];
}

export interface SitemapEntries {
  categories: SitemapEntry[];
  pages: SitemapEntry[];
  articles: SitemapEntry[];
  vehicles: VehicleLanding[];
  vehicle_categories: VehicleCategoryLanding[];
  // Number of products-N.xml files.
  product_files: number;
  truncated: boolean;
}

export interface SitemapProduct extends SitemapEntry {
  title: string;
  image: string | null;
}

// What the layout loader hands every route's meta.
export interface LayoutSeoData {
  seo: PublicSeoSettings;
  origin: string;
}
