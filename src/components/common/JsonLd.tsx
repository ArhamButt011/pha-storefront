import { safeJsonLd } from "@/lib/seo";

/** schema.org structured data, escaped so merchant text can't break out. */
export function JsonLd({ data }: { data: unknown }) {
  // eslint-disable-next-line react/no-danger
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(data) }} />;
}
