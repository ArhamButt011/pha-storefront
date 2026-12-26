// Small joining words that read better in lower case mid-title.
const MINOR_WORDS = new Set(["AND", "OR", "FOR", "OF", "THE", "TO", "IN", "ON", "WITH", "A", "AN"]);

// One- and two-letter tokens are model codes (ZK, RS), so they stay upper.
const MAX_CODE_LENGTH = 2;

// Longer values are several numbers or a note, too much for a title.
const MAX_TITLE_PART_NUMBER = 18;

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
  if (word === word.toLowerCase()) return word;
  if (letters.length <= MAX_CODE_LENGTH || ACRONYMS.has(letters)) return word;
  return word.charAt(0) + word.slice(1).toLowerCase();
}

/** "Used", "Refurbished" or "New" from the free-text condition, else "". */
export function conditionWord(condition: string | null | undefined): string {
  const normalized = (condition ?? "").toLowerCase();
  if (normalized.includes("refurb")) return "Refurbished";
  if (normalized.includes("used")) return "Used";
  return normalized.includes("new") ? "New" : "";
}

/** Leads with "Used" or "Refurbished": the word parts buyers search with. */
export function titleWithCondition(title: string, condition: string | null | undefined): string {
  const word = conditionWord(condition);
  if (!word || word === "New" || new RegExp(`\\b${word}\\b`, "i").test(title)) return title;
  return `${word} ${title}`;
}

const compact = (text: string) => text.replace(/[^A-Za-z0-9]/g, "").toLowerCase();

/** Title plus its part number, the text buyers search, unless it's there. */
export function titleWithPartNumber(title: string, partNumber: string | null | undefined): string {
  const number = partNumber?.trim() ?? "";
  const usable = number.length <= MAX_TITLE_PART_NUMBER && /\d/.test(number);
  return usable && !compact(title).includes(compact(number)) ? `${title} ${number}` : title;
}

/** Letters of every word but small joiners: "GUARD 2014 to 2017" is caps. */
const significantLetters = (title: string) =>
  title
    .split(/\s+/)
    .filter((word) => !MINOR_WORDS.has(word.toUpperCase()))
    .join("")
    .replace(/[^A-Za-z]/g, "");

/** Display-only title case for ALL-CAPS product titles; others pass through. */
export function formatProductTitle(title: string): string {
  const letters = significantLetters(title);
  if (!letters || letters !== letters.toUpperCase()) return title;
  return title
    .split(/(\s+|-|\/)/)
    .map((part, i) => (/^(\s+|-|\/)$/.test(part) ? part : formatWord(part, i)))
    .join("");
}
