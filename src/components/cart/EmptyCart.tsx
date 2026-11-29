import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CheckoutStatusMessage } from "@/components/checkout/CheckoutStatusMessage";

export function EmptyCart() {
  return (
    <CheckoutStatusMessage
      icon={ShoppingCart}
      title="Your cart is empty"
      className="max-w-2xl py-20"
      actions={
        <Button size="lg" asChild>
          <Link to="/shop">Browse Parts</Link>
        </Button>
      }
    >
      <p className="mx-auto max-w-sm">
        You haven't added any parts yet. Browse our catalogue to find the right parts for your vehicle.
      </p>
    </CheckoutStatusMessage>
  );
}
