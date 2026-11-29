import type { FeaturedCollection } from "@/types/category";

// Slugs must match the categories created in the dashboard.
export const FEATURED_COLLECTIONS: FeaturedCollection[] = [
  {
    slug: "popular-bundles",
    title: "Popular Bundles",
    description: "Curated part kits built to fit together, priced to bundle.",
    img: "/images/home/parts-boxes.webp",
  },
  {
    slug: "body-kits",
    title: "Body Kits",
    description: "Bumpers, skirts, spoilers and styling upgrades for your build.",
    img: "/images/categories/body-kits.webp",
  },
];
