import type { PageMetaOverride, PublicSeoSettings } from "@/types/seo";

const BLANK_PAGE_META: PageMetaOverride = { meta_title: "", meta_description: "" };
const BLANK_TEMPLATES = { product: BLANK_PAGE_META, category: BLANK_PAGE_META, vehicle: BLANK_PAGE_META, blog_tag: BLANK_PAGE_META };

// Fallbacks for when the dashboard's SEO settings leave these blank.
export const DEFAULT_SITE_DESCRIPTION =
  "Shop genuine and aftermarket automotive parts online in Australia: lighting, exterior, engine, suspension and electrical parts, delivered Australia-wide from Melbourne.";
export const DEFAULT_OG_IMAGE_PATH = "/images/og-default.jpg";

// Square raster logo for search engines; header and icons use smaller files.
export const STORE_LOGO_PATH = "/branding/logo-512.webp";

// Used when the SEO API is down, so pages still render sane tags.
export const EMPTY_SEO_SETTINGS: PublicSeoSettings = {
  site_name: "Parts Hub Australia",
  title_template: "%s | Parts Hub Australia",
  default_description: DEFAULT_SITE_DESCRIPTION,
  default_og_image: "",
  google_verification: "",
  bing_verification: "",
  social_profiles: [],
  robots_disallow: [],
  meta_keywords: [],
  meta_templates: BLANK_TEMPLATES,
  template_defaults: BLANK_TEMPLATES,
  page_meta: {
    home: BLANK_PAGE_META,
    shop: BLANK_PAGE_META,
    categories: BLANK_PAGE_META,
    bundles: BLANK_PAGE_META,
    blog: BLANK_PAGE_META,
    parts: BLANK_PAGE_META,
    about: BLANK_PAGE_META,
    contact: BLANK_PAGE_META,
    returns_policy: BLANK_PAGE_META,
    shipping_policy: BLANK_PAGE_META,
  },
  footer_pages: [],
};

// RR7 derives a route's id from its file path under appDirectory.
export const LAYOUT_ROUTE_ID = "components/layout/Layout";

// The bare domain is the one address search engines should know.
export const WWW_PREFIX = /^www\./i;

// Shopping flow pages search engines should never index.
export const NOINDEX_PATH_PREFIXES = ["/cart", "/checkout"];

export const META_DESCRIPTION_LENGTH = 160;

// Results cut longer titles; they show the site's name beside them anyway.
export const META_TITLE_LENGTH = 60;

// Static storefront pages listed in the sitemap ahead of catalogue URLs.
export const SITEMAP_STATIC_PATHS = [
  "/",
  "/shop",
  "/categories",
  "/parts",
  "/about",
  "/contact",
  "/track-order",
  "/returns-policy",
  "/shipping-policy",
];

// Section files listed by the /sitemap.xml index.
export const SITEMAP_DIR = "/sitemaps";
export const SITEMAP_CORE_FILE = "core.xml";
export const SITEMAP_BLOG_FILE = "blog.xml";
export const SITEMAP_PRODUCTS_FILE = /^products-(\d+)\.xml$/;
export const sitemapProductsFile = (page: number) => `products-${page}.xml`;
export const SITEMAP_XMLNS = "http://www.sitemaps.org/schemas/sitemap/0.9";
export const SITEMAP_IMAGE_XMLNS = "http://www.google.com/schemas/sitemap-image/1.1";

// Fewer published posts than this makes a tag page thin, so noindex it.
export const BLOG_TAG_MIN_INDEXABLE = 3;

// Caps the fitment list in Product JSON-LD; the page shows them all.
export const JSON_LD_MAX_FITMENTS = 25;

export const VEHICLES_PATH = "/parts";

// How long a server process reuses the list of vehicle pages.
export const VEHICLE_PAGES_CACHE_MS = 5 * 60 * 1000;

// Vehicle links shown on one category or product page.
export const CATEGORY_VEHICLE_LINKS = 24;
export const PRODUCT_VEHICLE_LINKS = 8;

// Names listed in a listing page's copy.
export const LISTING_COPY_HIGHLIGHTS = 5;

export const ROBOTS_DEFAULT_DISALLOW = ["/cart", "/checkout"];

export const SEO_RESOURCE_CACHE = "public, max-age=3600";

export const BLOG_PATH = "/blog";
export const CONTENT_PAGE_PATH = "/pages";
