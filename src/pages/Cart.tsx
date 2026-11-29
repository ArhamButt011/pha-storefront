import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PageBanner } from "@/components/common/PageBanner";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { Button } from "@/components/ui/button";
import { CartItemCard } from "@/components/cart/CartItemCard";
import { OrderSummary } from "@/components/cart/OrderSummary";
import { useDiscountQuote } from "@/hooks/useDiscountQuote";
import { quotedDiscountLine } from "@/utils/discountQuote";
import { EmptyCart } from "@/components/cart/EmptyCart";
import { useCart } from "@/hooks/useCart";

function Cart() {
  const { items, totalItems, totalPrice, totalShipping, hasCalculatedShipping } = useCart();
  // No code here: shows the automatic discount the cart already qualifies for.
  const quote = useDiscountQuote({ items, code: "", shippingCents: Math.round(totalShipping * 100) });
  const navigate = useNavigate();

  return (
    <>
      <PageBanner title="Your Cart" breadcrumbs={[{ label: "Cart" }]} image={PAGE_BANNER_IMAGES.cart} />
      <main className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-fg sm:text-3xl">
                Your Build{" "}
                <span className="text-fg-muted">
                  ({totalItems} {totalItems === 1 ? "Item" : "Items"})
                </span>
              </h2>
              <Button asChild variant="outline" size="sm">
                <Link to="/shop">
                  <ArrowLeft className="h-4 w-4" /> Keep Shopping
                </Link>
              </Button>
            </div>

            <div className="grid min-w-0 gap-8 lg:grid-cols-[1fr_380px]">
              <div className="min-w-0 space-y-4">
                {items.map((item) => (
                  <CartItemCard key={item.id} item={item} />
                ))}
              </div>
              <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
                <OrderSummary
                  subtotal={totalPrice}
                  shipping={totalShipping}
                  hasCalculatedShipping={hasCalculatedShipping}
                  onCheckout={() => navigate("/checkout")}
                  discount={quotedDiscountLine(quote)}
                />
              </div>
            </div>
          </>
        )}
      </main>
    </>
  );
}

export default Cart;
