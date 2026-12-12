import { VEHICLES_PATH } from "@/constants/seo";

/** Canonical listing URL for a category, keyed by its slug. */
export const categoryPath = (slug: string) => `/shop/${encodeURIComponent(slug)}`;

/** /parts/<make> or /parts/<make>/<model>, from the API's slugs. */
export const vehiclePath = (makeSlug: string, modelSlug?: string) =>
  `${VEHICLES_PATH}/${encodeURIComponent(makeSlug)}${modelSlug ? `/${encodeURIComponent(modelSlug)}` : ""}`;

/** Same rules as the API's generateSlug, so links match its vehicle slugs. */
export const toSlug = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "");
