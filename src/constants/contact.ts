// Single source for contact details shown across the storefront.
export const SUPPORT_EMAIL = "sales@partshubaustralia.com.au";
export const SUPPORT_PHONE = "0393575313";
export const SUPPORT_PHONE_DISPLAY = "(03) 9357 5313";
export const STORE_ADDRESS = "34 Killara Rd, Campbellfield VIC 3061";
export const STORE_MAP_URL = "https://maps.google.com/?q=34+Killara+Rd+Campbellfield+VIC+3061";

// Structured address for schema.org; keep in step with STORE_ADDRESS.
export const STORE_POSTAL_ADDRESS = {
  streetAddress: "34 Killara Rd",
  addressLocality: "Campbellfield",
  addressRegion: "VIC",
  postalCode: "3061",
  addressCountry: "AU",
};

export const SOCIAL_LINKS = [
  { network: "facebook", label: "Facebook", url: "https://www.facebook.com/p/Parts-Hub-Australia-61591083704746/" },
  { network: "instagram", label: "Instagram", url: "https://www.instagram.com/partshubaustralia/" },
] as const;
