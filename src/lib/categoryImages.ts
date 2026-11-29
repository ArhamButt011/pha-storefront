// Categories have no image field, so each live slug maps to a curated photo.
const CATEGORY_DIR = "/images/categories";

// Photo file per slug; related categories share the closest photo.
const PHOTO_BY_SLUG: Record<string, string> = {
  headlights: "headlights",
  taillights: "taillights",
  grille: "grille",
  "body-exterior": "body-exterior",
  "body-kits": "body-kits",
  spoilers: "spoilers",
  "brakes-rotors": "brakes-rotors",
  "brakes-suspension": "control-arms",
  suspension: "suspension",
  "control-arms": "control-arms",
  "engine-parts": "engine-parts",
  "engine-drivetrain": "transmission",
  "filters-fluids": "filters-fluids",
  exhaust: "exhaust",
  "exhaust-emissions": "exhaust",
  transmission: "transmission",
  "transmission-gearbox": "transmission",
  electrical: "electrical",
  "electrical-lighting": "electrical",
  "interior-accessories": "interior-accessories",
  "cooling-heating": "cooling-heating",
  "wheels-tyres": "wheels-tyres",
  "popular-bundles": "body-kits",
  // Legacy slugs still used by the static category data.
  engine: "engine-parts",
  "turbo-systems": "engine-parts",
  cooling: "cooling-heating",
  brakes: "brakes-rotors",
  drivetrain: "transmission",
  lighting: "headlights",
  interior: "interior-accessories",
};

// Unknown slugs cycle through the most on-brand photos.
const FALLBACK_PHOTOS = ["headlights", "taillights", "grille", "body-exterior", "suspension", "engine-parts"];

export function getCategoryImage(slug: string, index: number): string {
  const photo = PHOTO_BY_SLUG[slug] ?? FALLBACK_PHOTOS[index % FALLBACK_PHOTOS.length];
  return `${CATEGORY_DIR}/${photo}.webp`;
}
