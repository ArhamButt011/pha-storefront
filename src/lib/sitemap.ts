// XML builders for /sitemap.xml (an index) and its /sitemaps/* files.

import { SEO_RESOURCE_CACHE, SITEMAP_IMAGE_XMLNS, SITEMAP_XMLNS } from "@/constants/seo";
import { escapeXml } from "@/lib/seo";

export interface SitemapUrl {
  path: string;
  lastmod?: string | null;
  image?: { url: string; title: string } | null;
}

const XML_HEADER = '<?xml version="1.0" encoding="UTF-8"?>\n';

const lastmodTag = (lastmod?: string | null) =>
  lastmod ? `<lastmod>${new Date(lastmod).toISOString().slice(0, 10)}</lastmod>` : "";

function renderUrl(origin: string, { path, lastmod, image }: SitemapUrl) {
  const img = image
    ? `<image:image><image:loc>${escapeXml(image.url)}</image:loc><image:title>${escapeXml(image.title)}</image:title></image:image>`
    : "";
  return `<url><loc>${escapeXml(`${origin}${path}`)}</loc>${lastmodTag(lastmod)}${img}</url>`;
}

export function xmlResponse(xml: string): Response {
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": SEO_RESOURCE_CACHE } });
}

export function renderUrlSet(origin: string, urls: SitemapUrl[]): string {
  const imageNs = urls.some((u) => u.image) ? ` xmlns:image="${SITEMAP_IMAGE_XMLNS}"` : "";
  return `${XML_HEADER}<urlset xmlns="${SITEMAP_XMLNS}"${imageNs}>\n${urls.map((u) => renderUrl(origin, u)).join("\n")}\n</urlset>\n`;
}

export function renderSitemapIndex(origin: string, paths: string[]): string {
  const items = paths.map((p) => `<sitemap><loc>${escapeXml(`${origin}${p}`)}</loc></sitemap>`).join("\n");
  return `${XML_HEADER}<sitemapindex xmlns="${SITEMAP_XMLNS}">\n${items}\n</sitemapindex>\n`;
}
