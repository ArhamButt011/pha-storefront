import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { Route } from "./+types/CartRestore";
import { NotFoundMessage } from "@/components/common/NotFoundMessage";
import { CART_RESTORE_PATH } from "@/constants/cart";
import { useHasRehydrated } from "@/hooks/useHasRehydrated";
import { getRecoveryCart } from "@/lib/api/checkoutRecovery";
import { getProductsByIds } from "@/lib/api/product";
import { buildMeta } from "@/lib/seo";
import { addItem } from "@/store/cartSlice";
import { mapApiProductToProduct } from "@/utils/mapApiProduct";
import { productToCartItem } from "@/utils/productToCartItem";
import type { AppDispatch, RootState } from "@/store/store";

export function meta({ matches, params }: Route.MetaArgs) {
  return buildMeta(matches, {
    title: "Your saved cart",
    path: `${CART_RESTORE_PATH}/${params.token}`,
    seo: { noindex: true },
  });
}

/** Opened from the cart reminder email: refills the cart, then shows it. */
export default function CartRestore() {
  const { token = "" } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const cart = useSelector((state: RootState) => state.cart.items);
  const hasRehydrated = useHasRehydrated();
  const [failed, setFailed] = useState(false);
  const started = useRef(false);

  // After rehydration, or the saved cart would overwrite what's added here.
  useEffect(() => {
    if (!hasRehydrated || started.current) return;
    started.current = true;
    const inCart = new Set(cart.map((i) => i.id));
    (async () => {
      try {
        const { items } = (await getRecoveryCart(token)).data;
        const wanted = items.filter((i) => !inCart.has(i.product));
        if (wanted.length) {
          const qty = new Map(wanted.map((i) => [i.product, i.quantity]));
          const res = await getProductsByIds(wanted.map((i) => i.product));
          for (const api of res.data.items) {
            const product = mapApiProductToProduct(api);
            if (product.stockCount === 0) continue;
            dispatch(addItem(productToCartItem(product, qty.get(product.id) ?? 1)));
          }
        }
        navigate("/cart", { replace: true });
      } catch {
        setFailed(true);
      }
    })();
  }, [hasRehydrated, cart, token, dispatch, navigate]);

  if (failed) {
    return (
      <NotFoundMessage
        eyebrow="Link expired"
        title="We couldn't find that cart"
        message="Saved carts are kept for 30 days. Your parts are still in the shop."
      />
    );
  }

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-site items-center justify-center px-4 pt-36 pb-20">
      <p className="text-fg-muted">Restoring your cart…</p>
    </main>
  );
}
