// Quotation page: its path, limits and what each status tells the customer.

import type { QuoteStatus } from "@/types/quote";

export const QUOTE_PATH = "/quote";
export const QUOTE_MESSAGE_MAX = 1000;

// "sent" needs no notice: the page itself asks for an answer.
export const QUOTE_NOTICE: Partial<Record<QuoteStatus, { title: string; message: string }>> = {
  draft: { title: "This quotation is being updated", message: "We'll email you the new version when it's ready." },
  offered: { title: "Offer sent", message: "We'll be in touch about it. You can still accept the quoted price below." },
  accepted: { title: "Quotation accepted", message: "Thank you. We'll contact you about payment and pickup or delivery." },
  converted: { title: "Quotation accepted", message: "Thank you. Your invoice has been prepared." },
  declined: { title: "This quotation is closed", message: "Contact us if you'd still like these parts." },
  expired: { title: "This quotation has expired", message: "Contact us and we'll send you an up-to-date price." },
};
