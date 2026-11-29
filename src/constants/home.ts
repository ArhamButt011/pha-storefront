import { BadgeCheck, CarFront, Headphones, LayoutGrid, RotateCcw, ShieldCheck, Truck, type LucideIcon } from "lucide-react";

export interface HomeTab {
  key: string;
  label: string;
  body: string;
}

export interface HomeReason {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface HomeStep {
  title: string;
  description: string;
  image: string;
}

// Self-hosted, descriptively named photos used across the home page.
export const HOME_HERO_IMAGE = "/images/home/car-workshop-hero.webp";

export interface HomeTrustItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

// Service points under the hero; each matches the published policies.
export const HOME_TRUST_ITEMS: HomeTrustItem[] = [
  { icon: Truck, title: "Australia-wide delivery", description: "Dispatched from Melbourne in 1–2 business days" },
  { icon: BadgeCheck, title: "Genuine & aftermarket", description: "Clearly labelled on every listing" },
  { icon: ShieldCheck, title: "Secure checkout", description: "Card payments processed by Stripe" },
  { icon: RotateCcw, title: "30-day returns", description: "On unused parts in original packaging" },
];

export const ABOUT_IMAGES = {
  top: "/images/categories/headlights.webp",
  bottom: "/images/categories/brakes-rotors.webp",
  tall: "/images/home/mechanic-fitting-part.webp",
};

export const ABOUT_TABS: HomeTab[] = [
  {
    key: "mission",
    label: "Our Mission",
    body: "Make finding the right automotive parts easier, with a diverse range and competitive pricing.",
  },
  {
    key: "promise",
    label: "Our Promise",
    body: "Clear listings that state whether a part is genuine or aftermarket, new or used, with photos of the part.",
  },
  {
    key: "warehouse",
    label: "Our Location",
    body: "Based in Campbellfield, Melbourne, we supply individuals, mechanics and businesses across Australia.",
  },
];

export const ABOUT_POINTS = ["Genuine and aftermarket parts", "Australia-wide delivery from Melbourne"];

export const PROCESS_STEPS: HomeStep[] = [
  {
    title: "Select Your Vehicle",
    description: "Enter your vehicle details to find suitable parts.",
    image: "/images/home/select-vehicle.webp",
  },
  {
    title: "Find Your Part",
    description: "Browse categories or search using product names and part numbers.",
    image: "/images/banners/parts-shelves.webp",
  },
  {
    title: "Checkout Securely",
    description: "Complete your order through the website.",
    image: "/images/home/secure-checkout.webp",
  },
  {
    title: "Get It Delivered",
    description: "Have your order shipped using available delivery options.",
    image: "/images/home/warehouse-dispatch.webp",
  },
];

export type FinderMode = "vehicle" | "part";

export const FINDER_TABS: { value: FinderMode; label: string }[] = [
  { value: "vehicle", label: "Search by vehicle" },
  { value: "part", label: "Search by part name or number" },
];
export const CONTACT_BAND_IMAGE = "/images/categories/interior-accessories.webp";

export const WHY_CHOOSE_REASONS: HomeReason[] = [
  {
    icon: LayoutGrid,
    title: "Wide Product Range",
    description: "Explore a diverse selection of automotive parts and replacement components.",
  },
  {
    icon: Truck,
    title: "Australia-Wide Shipping",
    description: "Convenient delivery options for customers across Australia.",
  },
  {
    icon: CarFront,
    title: "Vehicle Compatibility",
    description: "Find suitable parts using vehicle make, model, year and part number where available.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description: "Our team is available to help you find the right parts.",
  },
];

export const WHY_CHOOSE_IMAGE = "/images/banners/workshop-moody.webp";
export const WHY_CHOOSE_WHEEL = "/images/categories/wheels-tyres.webp";

export const HOME_CATEGORIES_COUNT = 8;
// Categories fetched before ranking by stock; covers the whole catalogue.
export const HOME_CATEGORY_POOL = 50;
export const HOME_PRODUCTS_COUNT = 8;
export const HOME_RECENT_POSTS_COUNT = 2;
