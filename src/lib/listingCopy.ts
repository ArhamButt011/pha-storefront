// Listing page copy built from live stock facts, so it's never boilerplate.

import { LISTING_COPY_HIGHLIGHTS } from "@/constants/seo";
import type { ListingFacts, ListingSubject, VehicleLinkChip } from "@/types/seo";

const joinList = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}` : (items[0] ?? "");

const dollars = (value: number) => `$${Math.round(value).toLocaleString("en-AU")}`;

/** "Genuine & Aftermarket", "Genuine", or "" when no part says. */
export function authenticityLabel({ genuine, aftermarket }: ListingFacts): string {
  return [genuine > 0 && "Genuine", aftermarket > 0 && "Aftermarket"].filter(Boolean).join(" & ");
}

function priceText({ price_min: min, price_max: max }: ListingFacts) {
  if (!min || !max) return "";
  return Math.round(min) === Math.round(max) ? `priced at ${dollars(min)}` : `priced from ${dollars(min)} to ${dollars(max)}`;
}

function yearsText({ year_from: from, year_to: to }: ListingFacts) {
  if (!from || !to) return "";
  return from === to ? `${from} models` : `${from} to ${to} models`;
}

function mixText({ genuine, aftermarket, used }: ListingFacts) {
  const parts = [genuine && `${genuine} genuine`, aftermarket && `${aftermarket} aftermarket`];
  const named = parts.filter((part): part is string => Boolean(part));
  // Used overlaps with genuine and aftermarket, so it's its own sentence.
  return [named.length ? `That includes ${joinList(named)}.` : "", used ? `${used} ${used === 1 ? "is" : "are"} used.` : ""].join(" ").trim();
}

/** "Headlights" reads alone; "Suspension" needs "Suspension Parts". */
export const categoryNoun = (name: string) => (/s$/i.test(name.trim()) ? name.trim() : `${name.trim()} Parts`);

/** "Jeep" already covers "Jeep Wrangler", so only the broader name stays. */
const broadestNames = (names: string[], limit: number) =>
  names.filter((name) => !names.some((other) => name.startsWith(`${other} `))).slice(0, limit);

/** Paragraphs for ListingIntro, split by blank lines. */
export function buildListingCopy(facts: ListingFacts, { noun, vehicle, highlights = [] }: ListingSubject): string {
  const subject = vehicle ? `${noun} for ${vehicle}` : noun;
  const scope = [yearsText(facts) && `covering ${yearsText(facts)}`, priceText(facts)].filter(Boolean).join(", ");
  const opening = `We list ${facts.count.toLocaleString("en-AU")} ${subject}${scope ? `, ${scope}` : ""}.`;
  // Some parts list several codes in one field; those repeat the others.
  const codes = facts.series.filter((code) => !/\s/.test(code));
  const series = codes.length > 1 ? `Series covered: ${joinList(codes)}.` : "";
  const named = highlights.length ? (vehicle ? `Popular types: ${joinList(highlights)}.` : `Vehicles covered include ${joinList(highlights)}.`) : "";
  const help =
    "Match the part number on your old part to the one on the listing, or check the make, model and years under Vehicle Compatibility. Not sure it fits? Call us before you order and we'll help confirm it.";
  return [[opening, mixText(facts), series, named].filter(Boolean).join(" "), help].join("\n\n");
}

/** Copy for a category page without its own description. */
export function buildCategoryCopy(name: string, facts: ListingFacts | null, links: VehicleLinkChip[]): string {
  if (!facts?.count) return "";
  const highlights = broadestNames(links.map((l) => l.label), LISTING_COPY_HIGHLIGHTS);
  return buildListingCopy(facts, { noun: categoryNoun(name).toLowerCase(), highlights });
}
