// Shared by every SSR route's meta/loader: URLs, JSON-LD and meta tags.

import type { MetaDescriptor } from "react-router";
import { SOCIAL_LINKS, STORE_MAP_URL, STORE_POSTAL_ADDRESS, SUPPORT_EMAIL, SUPPORT_PHONE } from "@/constants/contact";
import {
  DEFAULT_OG_IMAGE_PATH,
  DEFAULT_SITE_DESCRIPTION,
  EMPTY_SEO_SETTINGS,
  STORE_LOGO_PATH,
  JSON_LD_MAX_FITMENTS,
  LAYOUT_ROUTE_ID,
  META_DESCRIPTION_LENGTH,
  META_TITLE_LENGTH,
  WWW_PREFIX,
} from "@/constants/seo";
import { SHIPPING_METHOD } from "@/constants/shipping";
import { SHOP_FILTER_PARAMS } from "@/constants/shopFilters";
import type { ApiProduct, ApiVehicle } from "@/types/apiProduct";
import type { LayoutSeoData, MetaTemplateKey, PageMetaKey, PublicSeoSettings, SeoMeta } from "@/types/seo";

// Pinned public origin (e.g. https://www.example.com.au) for canonical URLs.
const PUBLIC_ORIGIN = typeof process !== "undefined" ? process.env.PUBLIC_ORIGIN?.replace(/\/$/, "") : undefined;

// NOTE: container nginx always says "http", so non-local hosts get https.
export function getOrigin(request: Request): string {
  if (PUBLIC_ORIGIN) return PUBLIC_ORIGIN;
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "").replace(WWW_PREFIX, "");
  const local = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  const proto = local ? (request.headers.get("x-forwarded-proto") ?? "http") : "https";
  return `${proto}://${host}`;
}

// Escaping "<" stops a merchant string like "</script>" closing the tag.
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function stripHtml(input: string): string {
  return input.replace(/<[^>]*>/g, "").trim();
}

// schema.org availability straight from stock_status, matching the feed.
export function mapAvailability(stockStatus: string): "InStock" | "OutOfStock" {
  return stockStatus === "out_of_stock" ? "OutOfStock" : "InStock";
}

// Free-text condition to schema.org ItemCondition; New, like the API default.
export function mapItemCondition(condition: string | null | undefined): string {
  const normalized = (condition ?? "").toLowerCase();
  if (normalized.includes("refurb")) return "RefurbishedCondition";
  if (normalized.includes("used")) return "UsedCondition";
  if (normalized.includes("damage")) return "DamagedCondition";
  return "NewCondition";
}

// Only real EAN/UPC lengths; an internal stock code would be a false GTIN.
export function validGtin(barcode: string | null | undefined): string | null {
  const digits = (barcode ?? "").trim();
  return /^(\d{8}|\d{12,14})$/.test(digits) ? digits : null;
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

type RouteMatch = { id: string; data?: unknown } | undefined;

/** The layout loader's SEO settings and origin, from any route's matches. */
export function getLayoutSeo(matches: readonly RouteMatch[]): LayoutSeoData {
  const data = matches.find((m) => m?.id === LAYOUT_ROUTE_ID)?.data as Partial<LayoutSeoData> | undefined;
  return { seo: data?.seo ?? EMPTY_SEO_SETTINGS, origin: data?.origin ?? "" };
}

export interface PageMetaInput {
  // The page's own title; the site's title template wraps it.
  title: string;
  description?: string;
  image?: string | null;
  // Path for og:url and the default canonical, e.g. "/blog/my-post".
  path: string;
  type?: "website" | "article" | "product";
  // Staff overrides: used exactly as typed, never templated.
  seo?: Partial<SeoMeta> | null;
  // Built-in pages whose meta is set under SEO settings.
  pageKey?: PageMetaKey;
  // Home's title is the site name, so it skips the template.
  rawTitle?: boolean;
  // From the dashboard's item-page patterns: a final title, used as typed.
  autoTitle?: string;
  // Used only when the page has no description of its own.
  autoDescription?: string;
  // Page 2+ of a listing, so paged descriptions aren't duplicates.
  pageNumber?: number;
  extra?: MetaDescriptor[];
}

const TOKEN = /\{(\w+)(?::([^}]*))?\}/g;

/** "{title}{brand: by }" with values in; a blank token drops its prefix. */
export function fillTemplate(pattern: string, tokens: Record<string, string | number | null | undefined>): string {
  return pattern
    .replace(TOKEN, (_, key: string, prefix = "") => {
      const value = tokens[key];
      return value === null || value === undefined || value === "" ? "" : `${prefix}${value}`;
    })
    .replace(/\s+/g, " ")
    .replace(/\s+([.,:;!?])/g, "$1")
    .replace(/([.,:;])(?:\s*[.,:;])+/g, "$1")
    .replace(/^[\s.,:;|–-]+|[\s,:;|–-]+$/g, "");
}

/** Title and description from the store's pattern for this kind of page. */
export function templateMeta(site: PublicSeoSettings, key: MetaTemplateKey, tokens: Record<string, string | number | null | undefined>) {
  const own = site.meta_templates?.[key];
  const fallback = site.template_defaults?.[key];
  const fill = (pattern?: string) => (pattern ? fillTemplate(pattern, { site: site.site_name, ...tokens }) : "");
  return {
    title: fill(own?.meta_title || fallback?.meta_title),
    // Staff-written pattern; outranks a product's own text when set.
    customDescription: fill(own?.meta_description),
    description: fill(own?.meta_description || fallback?.meta_description),
  };
}

// A blank or bare "%s" template would drop the brand, so append the site name.
function applyTemplate(template: string, title: string, siteName: string) {
  const usable = template.trim() && template.trim() !== "%s" ? template : `%s | ${siteName}`;
  return usable.includes("%s") ? usable.replace("%s", title) : `${title} | ${usable}`;
}

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Drops a trailing "| Site" from a long title, so the part number shows. */
export function fitTitle(title: string, siteName: string): string {
  if (title.length <= META_TITLE_LENGTH || !siteName) return title;
  return title.replace(new RegExp(`\\s*[|–—-]\\s*${escapeRegExp(siteName)}$`), "") || title;
}

function clip(text: string) {
  const plain = stripHtml(text).replace(/\s+/g, " ").trim();
  if (plain.length <= META_DESCRIPTION_LENGTH) return plain;
  const cut = plain.slice(0, META_DESCRIPTION_LENGTH - 1);
  // Ends on a whole word, unless the text is one unbroken run.
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), META_DESCRIPTION_LENGTH / 2)).replace(/[\s,.;:]+$/, "")}…`;
}

/** Title, description, Open Graph, Twitter, canonical and robots tags. */
export function buildMeta(matches: readonly RouteMatch[], input: PageMetaInput): MetaDescriptor[] {
  const { seo: site, origin } = getLayoutSeo(matches);
  const override = input.pageKey ? site.page_meta?.[input.pageKey] : undefined;
  const ownTitle = input.seo?.meta_title || override?.meta_title;
  // Staff-typed titles are used as written; built ones lose the brand if long.
  const title =
    ownTitle ||
    (input.rawTitle ? input.title : fitTitle(input.autoTitle || applyTemplate(site.title_template, input.title, site.site_name), site.site_name));
  const pagePrefix = (input.pageNumber ?? 1) > 1 ? `Page ${input.pageNumber}: ` : "";
  const description = clip(
    pagePrefix +
      (input.seo?.meta_description ||
        override?.meta_description ||
        input.description ||
        input.autoDescription ||
        site.default_description ||
        DEFAULT_SITE_DESCRIPTION),
  );
  const image = input.seo?.og_image || input.image || site.default_og_image || `${origin}${DEFAULT_OG_IMAGE_PATH}`;
  const url = `${origin}${input.path}`;
  const canonical = input.seo?.canonical_url || url;

  return [
    { title },
    { name: "description", content: description },
    ...(site.meta_keywords?.length ? [{ name: "keywords", content: site.meta_keywords.join(", ") }] : []),
    // Large previews let search and Discover show the part's photo full size.
    { name: "robots", content: input.seo?.noindex ? "noindex,follow" : "index,follow,max-image-preview:large" },
    { tagName: "link", rel: "canonical", href: canonical },
    { property: "og:site_name", content: site.site_name },
    { property: "og:locale", content: "en_AU" },
    { property: "og:type", content: input.type ?? "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    ...(image ? [{ property: "og:image", content: image }, { property: "og:image:alt", content: title }] : []),
    { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    ...(image ? [{ name: "twitter:image", content: image }] : []),
    ...(input.extra ?? []),
  ];
}

/** schema.org store and website (with sitelinks search) for every page. */
export function buildOrganizationJsonLd(seo: PublicSeoSettings, origin: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoPartsStore",
        "@id": `${origin}/#store`,
        name: seo.site_name,
        url: origin,
        logo: `${origin}${STORE_LOGO_PATH}`,
        image: `${origin}${DEFAULT_OG_IMAGE_PATH}`,
        description: seo.default_description || DEFAULT_SITE_DESCRIPTION,
        telephone: `+61${SUPPORT_PHONE.slice(1)}`,
        email: SUPPORT_EMAIL,
        address: { "@type": "PostalAddress", ...STORE_POSTAL_ADDRESS },
        hasMap: STORE_MAP_URL,
        areaServed: { "@type": "Country", name: "Australia" },
        sameAs: [...new Set([...SOCIAL_LINKS.map((l) => l.url), ...seo.social_profiles])],
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        name: seo.site_name,
        url: origin,
        publisher: { "@id": `${origin}/#store` },
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${origin}/shop?${SHOP_FILTER_PARAMS.search}={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

/** schema.org BreadcrumbList; items without an href resolve to the page URL. */
export function buildBreadcrumbJsonLd(items: { label: string; href?: string }[], origin: string, pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: item.href ? `${origin}${item.href}` : pageUrl,
    })),
  };
}

/** schema.org ItemList of the cards on a listing page, in display order. */
export function buildItemListJsonLd(items: { name: string; path: string }[], origin: string, startPosition = 1) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: startPosition + i,
      name: item.name,
      url: `${origin}${item.path}`,
    })),
  };
}

const yearRange = (from: number | null | undefined, to: number | null | undefined) =>
  from ? (to && to !== from ? `${from}–${to}` : `${from}`) : "";

/** "Toyota Hilux GUN126 2015–2020", the label shoppers search with. */
export function vehicleLabel(v: Partial<ApiVehicle> | null | undefined): string {
  return [v?.make, v?.model, v?.model_code, yearRange(v?.year_from, v?.year_to)].filter(Boolean).join(" ");
}

/** Vehicles a part fits, as schema.org Car entries for Product JSON-LD. */
export function buildFitmentJsonLd(fitments: ApiVehicle[]) {
  return fitments
    .filter((v) => v.make)
    .slice(0, JSON_LD_MAX_FITMENTS)
    .map((v) => ({
      "@type": "Car",
      name: vehicleLabel(v),
      brand: { "@type": "Brand", name: v.make },
      ...(v.model ? { model: v.model } : {}),
      ...(v.year_from ? { vehicleModelDate: String(v.year_from) } : {}),
    }));
}

type DescribableProduct = Pick<ApiProduct, "title" | "description" | "brand" | "mpn" | "condition" | "authenticity" | "vehicle" | "categories" | "shipping_method">;

/** Meta description from structured fields when the product has none. */
export function buildProductDescription(product: DescribableProduct): string {
  const own = stripHtml(product.description ?? "");
  if (own) return own;
  const fits = vehicleLabel(product.vehicle);
  const category = product.categories?.[0]?.name;
  const kind = product.authenticity || category ? [product.authenticity, category ?? "part"].filter(Boolean).join(" ") : "";
  const delivery = product.shipping_method === SHIPPING_METHOD.PICKUP ? "pickup from Melbourne" : "shipped Australia-wide from Melbourne";
  const condition = product.condition ? product.condition.charAt(0) + product.condition.slice(1).toLowerCase() : "";
  return [
    // Too little structured data to describe it, so lead with the title.
    kind && fits ? `${kind} for ${fits}.` : `${product.title}${fits ? `, fits ${fits}` : ""}.`,
    product.mpn ? `Part no. ${product.mpn}.` : "",
    condition ? `${condition} condition, ${delivery}.` : `${delivery.charAt(0).toUpperCase()}${delivery.slice(1)}.`,
  ]
    .filter(Boolean)
    .join(" ");
}
