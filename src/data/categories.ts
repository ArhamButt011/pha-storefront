import { getCategoryImage } from "@/lib/categoryImages";

export interface CategoryMeta {
  slug: string;
  title: string;
  breadcrumbParent: string;
  description: string;
  img: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "engine",
    title: "Engine",
    breadcrumbParent: "Performance",
    description: "Pistons, gaskets, timing components and full engine builds for maximum output and reliability.",
    img: getCategoryImage("engine", 0),
  },
  {
    slug: "suspension",
    title: "Suspension Systems",
    breadcrumbParent: "Performance",
    description: "Precision-engineered suspension components designed for ultimate track performance and street comfort. Explore our curated range for your vehicle.",
    img: getCategoryImage("suspension", 0),
  },
  {
    slug: "turbo-systems",
    title: "Turbo Systems",
    breadcrumbParent: "Performance",
    description: "Turbochargers, intercoolers and boost hardware to unlock serious power gains.",
    img: getCategoryImage("turbo-systems", 0),
  },
  {
    slug: "cooling",
    title: "Cooling",
    breadcrumbParent: "Performance",
    description: "Radiators, fans and oil coolers that keep your build running at its best under load.",
    img: getCategoryImage("cooling", 0),
  },
  {
    slug: "brakes",
    title: "Brakes",
    breadcrumbParent: "Performance",
    description: "Pads, rotors, calipers and full big-brake kits engineered for repeatable stopping power.",
    img: getCategoryImage("brakes", 0),
  },
  {
    slug: "electrical",
    title: "Electrical",
    breadcrumbParent: "Performance",
    description: "Batteries, alternators, starters and wiring components for a dependable electrical system.",
    img: getCategoryImage("electrical", 0),
  },
  {
    slug: "exhaust",
    title: "Exhaust Systems",
    breadcrumbParent: "Performance",
    description: "Cat-back systems, headers and mufflers engineered for flow, sound and weight savings.",
    img: getCategoryImage("exhaust", 0),
  },
  {
    slug: "drivetrain",
    title: "Drivetrain",
    breadcrumbParent: "Performance",
    description: "Clutches, differentials and driveshafts built to handle everything your engine can throw at them.",
    img: getCategoryImage("drivetrain", 0),
  },
  {
    slug: "wheels-tyres",
    title: "Wheels & Tyres",
    breadcrumbParent: "Performance",
    description: "Forged wheels and performance rubber to put the power down with confidence.",
    img: getCategoryImage("wheels-tyres", 0),
  },
  {
    slug: "lighting",
    title: "Lighting",
    breadcrumbParent: "Performance",
    description: "LED, HID and driving lights for better visibility and a sharper look.",
    img: getCategoryImage("lighting", 0),
  },
  {
    slug: "interior",
    title: "Interior Accessories",
    breadcrumbParent: "Performance",
    description: "Gauges, pedals and trim upgrades that sharpen the cabin experience.",
    img: getCategoryImage("interior", 0),
  },
  {
    slug: "body-exterior",
    title: "Body & Exterior",
    breadcrumbParent: "Performance",
    description: "Splitters, bumpers and aero components engineered for form and function.",
    img: getCategoryImage("body-exterior", 0),
  },
];

export function getCategoryBySlug(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}
