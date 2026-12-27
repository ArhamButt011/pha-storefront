import { OrderProgress } from "@/components/order-tracking/OrderProgress";
import { ShipmentDetails } from "@/components/order-tracking/ShipmentDetails";
import { Button } from "@/components/ui/button";
import { STORE_MAP_URL } from "@/constants/contact";
import { PICKUP_LOCATION } from "@/constants/checkout";
import { STAGE_STEP, STAGE_TEXT, TRACKING_STEPS } from "@/constants/orderTracking";
import { formatDate } from "@/utils/format";
import type { TrackedOrder } from "@/types/orderTracking";

interface TrackedOrderCardProps {
  order: TrackedOrder;
  onReset: () => void;
}

/** Where one order is up to, and what's in it. */
export function TrackedOrderCard({ order, onReset }: TrackedOrderCardProps) {
  const { title, message } = STAGE_TEXT[order.stage];
  const step = STAGE_STEP[order.stage];
  const showPickup = order.delivery_method === "pickup" && step !== undefined && order.stage !== "collected";

  return (
    <div className="space-y-6">
      <div role="status">
        <p className="text-sm text-fg-muted">
          Order {order.order_number}, placed {formatDate(order.ordered_at)}
        </p>
        <h2 className="mt-1 font-display text-3xl font-bold text-fg">{title}</h2>
        <p className="mt-1 text-fg-muted">{message}</p>
      </div>

      {step !== undefined && <OrderProgress steps={TRACKING_STEPS[order.delivery_method]} current={step} />}
      {order.shipment && <ShipmentDetails shipment={order.shipment} />}

      {showPickup && (
        <section className="border-t border-border pt-6">
          <h3 className="text-sm text-fg-muted">Collect from</h3>
          <p className="mt-1 font-semibold text-fg">{PICKUP_LOCATION.name}</p>
          <a href={STORE_MAP_URL} target="_blank" rel="noreferrer" className="text-fg underline underline-offset-2 hover:text-accent">
            {PICKUP_LOCATION.address}
          </a>
        </section>
      )}

      <section className="border-t border-border pt-6">
        <h3 className="text-sm text-fg-muted">In this order</h3>
        <ul className="mt-2 space-y-1.5">
          {order.items.map((item, i) => (
            <li key={`${item.name}-${i}`} className="flex justify-between gap-6 text-fg">
              <span className="min-w-0">{item.name}</span>
              <span className="shrink-0 text-fg-muted">Qty {item.quantity}</span>
            </li>
          ))}
        </ul>
      </section>

      <Button type="button" variant="ghost" size="sm" className="-ml-6 text-fg-muted" onClick={onReset}>
        Track another order
      </Button>
    </div>
  );
}
