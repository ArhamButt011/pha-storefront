/** Zero-padded two-digit number, e.g. 4 -> "04". */
export function padTwo(n: number) {
  return String(n).padStart(2, "0");
}

/** True for absolute http(s) links, which leave the SPA via a plain <a>. */
export function isExternalUrl(url: string) {
  return /^https?:\/\//.test(url);
}

/** "28 Nov 2026" in Australian order. */
export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
}

/** "28 Nov 2026, 2:05 pm" in the reader's own time zone. */
export function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-AU", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
}

/** ["Quality Repair", "Center"]: lets a heading colour its last word. */
export function splitLastWord(text: string): [string, string] {
  const trimmed = text.trim();
  const at = trimmed.lastIndexOf(" ");
  return at === -1 ? ["", trimmed] : [trimmed.slice(0, at), trimmed.slice(at + 1)];
}
