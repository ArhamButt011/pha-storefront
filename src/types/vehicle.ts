// Makes we stock parts for, leading with the biggest; logos in public/brands.
export interface StockedMake {
  name: string;
  // Monochrome logo path, or null to fall back to a text wordmark.
  logo: string | null;
}

export interface SelectedVehicle {
  make: string;
  model: string;
  model_code: string;
  year_from: string;
  year_to: string;
}

export interface VehicleYears {
  year_from: number;
  year_to: number | null;
}
