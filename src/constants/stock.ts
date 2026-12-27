import type { StockStatus } from "@/types/product";
import type { ApiStockStatus } from "@/types/apiProduct";


// Stock dot colour, shared by ProductCard and ProductDetails.
export const STOCK_DOT: Record<StockStatus, string> = {
  "in-stock": "bg-ok",
  limited: "bg-accent",
  "out-of-stock": "bg-danger",
};

export function mapApiStockStatus(status: ApiStockStatus | undefined): StockStatus {
  if (status === "low_stock") return "limited";
  if (status === "out_of_stock") return "out-of-stock";
  return "in-stock";
}

export function stockLabel(status: StockStatus, count: number | null): string {
  if (status === "out-of-stock") return "Out of Stock";
  // Only low stock (1-3 units) shows the exact count.
  if (status === "limited") return count ? `Low Stock (${count} left)` : "Low Stock";
  return "In Stock";
}
