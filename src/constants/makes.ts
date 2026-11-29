// Makes we stock parts for, leading with the biggest; logos in public/brands.
export interface StockedMake {
  name: string;
  // Monochrome logo path, or null to fall back to a text wordmark.
  logo: string | null;
}

export const STOCKED_MAKES: StockedMake[] = [
  { name: "Land Rover", logo: "/brands/landrover.svg" },
  { name: "Jeep", logo: "/brands/jeep.svg" },
  { name: "Toyota", logo: "/brands/toyota.svg" },
  { name: "Tesla", logo: "/brands/tesla.svg" },
  { name: "Mitsubishi", logo: "/brands/mitsubishi.svg" },
  { name: "Audi", logo: "/brands/audi.svg" },
  { name: "Chery", logo: null },
  { name: "Porsche", logo: "/brands/porsche.svg" },
  { name: "BMW", logo: "/brands/bmw.svg" },
  { name: "Mercedes-Benz", logo: "/brands/mercedes.svg" },
  { name: "Volkswagen", logo: "/brands/volkswagen.svg" },
];

/** Shop URL filtered to one make, matching the vehicle finder's query. */
export const makeShopHref = (make: string) => `/shop?make=${encodeURIComponent(make)}`;
