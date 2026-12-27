import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import type { Route } from "./+types/TrackOrder";
import { OrderLookupForm } from "@/components/common/OrderLookupForm";
import { PageBanner } from "@/components/common/PageBanner";
import { PolicyContactCard } from "@/components/common/PolicyContactCard";
import { TrackedOrderCard } from "@/components/order-tracking/TrackedOrderCard";
import { TRACK_ORDER_PARAM, TRACK_ORDER_PATH } from "@/constants/orderTracking";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { trackOrder } from "@/lib/api/orderTracking";
import { buildMeta } from "@/lib/seo";
import type { TrackedOrder } from "@/types/orderTracking";

export function meta({ matches }: Route.MetaArgs) {
  return buildMeta(matches, {
    title: "Track Your Order",
    description: "See where your order is with its number and your email.",
    path: TRACK_ORDER_PATH,
  });
}

export default function TrackOrder() {
  const [params] = useSearchParams();
  const linked = params.get(TRACK_ORDER_PARAM) ?? "";
  const [order, setOrder] = useState<TrackedOrder | null>(null);

  return (
    <main>
      <PageBanner
        title="Track Your Order"
        breadcrumbs={[{ label: "Track Your Order" }]}
        description="See where your order is up to."
        image={PAGE_BANNER_IMAGES.policy}
      />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
        <section className="rounded-lg border border-border bg-bg p-6 shadow-soft sm:p-8">
          {order ? (
            <TrackedOrderCard order={order} onReset={() => setOrder(null)} />
          ) : (
            <OrderLookupForm
              key={linked}
              title="Find your order"
              submitLabel="Track order"
              initialOrderNumber={linked}
              onLookup={async (lookup) => setOrder((await trackOrder(lookup)).data)}
            />
          )}
        </section>
        <PolicyContactCard message="Something not right with your order? Get in touch and we'll help." />
      </div>
    </main>
  );
}
