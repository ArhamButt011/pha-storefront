// Small joining words that read better in lower case mid-title.
const MINOR_WORDS = new Set(["AND", "OR", "FOR", "OF", "THE", "TO", "IN", "ON", "WITH", "A", "AN"]);

// One- and two-letter tokens are model codes (ZK, RS), so they stay upper.
const MAX_CODE_LENGTH = 2;

// Three-letter tokens kept upper; any other three-letter word is title-cased.
const ACRONYMS = new Set([
  "LED", "HID", "DRL", "SRT", "OEM", "ABS", "SUV", "LWB", "SWB", "AWD",
  "BMW", "AMG", "HSE", "SVR", "TDI", "GTS", "GTI", "LPG", "ECU", "USB",
]);

function formatWord(word: string, index: number): string {
  const letters = word.replace(/[^A-Za-z]/g, "");
  if (!letters) return word;
  // Part numbers and model codes (L494, 8R, LR061588) stay exactly as stored.
  if (/\d/.test(word)) return word;
  if (index > 0 && MINOR_WORDS.has(letters)) return word.toLowerCase();
  if (letters.length <= MAX_CODE_LENGTH || ACRONYMS.has(letters)) return word;
  return word.charAt(0) + word.slice(1).toLowerCase();
}

/** Display-only title case for ALL-CAPS product titles; others pass through. */
export function formatProductTitle(title: string): string {
  const letters = title.replace(/[^A-Za-z]/g, "");
  if (!letters || letters !== letters.toUpperCase()) return title;
  return title
    .split(/(\s+|-|\/)/)
    .map((part, i) => (/^(\s+|-|\/)$/.test(part) ? part : formatWord(part, i)))
    .join("");
}
