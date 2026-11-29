import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/utils/cn";

interface Props {
  onClick?: () => void;
  className?: string;
}

export function CartLink({ onClick, className }: Props) {
  const { totalItems: cartCount } = useCart();

  return (
    <Link
      to="/cart"
      onClick={onClick}
      className={cn("relative p-2 text-fg-muted transition-colors hover:text-fg", className)}
      aria-label={cartCount > 0 ? `Cart (${cartCount} items)` : "Cart"}
    >
      <ShoppingCart className="h-6 w-6" />
      {cartCount > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-accent-fg">
          {cartCount}
        </span>
      )}
    </Link>
  );
}
