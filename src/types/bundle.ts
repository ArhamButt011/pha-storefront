export interface Bundle {
  id: string;
  title: string;
  img: string;
  fitmentLabel: string;
  /** Makes this bundle fits — "all" means universal fitment */
  fits: string[] | "all";
  tags: string[];
  includes: string[];
  price: number;
  oldPrice: number;
}
