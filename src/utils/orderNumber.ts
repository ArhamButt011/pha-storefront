/** Looks like "ORD-00012", "#00012" or "ord 12", not a part's name. */
export function isLikeOrderNumber(text: string) {
  return /^#?\s*(?:[a-z]{2,10}[-\s]?)?\d{1,9}$/i.test(text.trim());
}
