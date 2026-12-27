import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, AlertTriangle, Printer, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageBanner } from "@/components/common/PageBanner";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { CheckoutStatusMessage } from "@/components/checkout/CheckoutStatusMessage";
import { InvoiceTitleBlock } from "@/components/checkout/invoice/InvoiceTitleBlock";
import { InvoiceAddressCard, type InvoiceAddress } from "@/components/checkout/invoice/InvoiceAddressCard";
import { InvoicePickupCard } from "@/components/checkout/invoice/InvoicePickupCard";
import { InvoiceItemsTable, type InvoiceItem } from "@/components/checkout/invoice/InvoiceItemsTable";
import { InvoicePaymentAndTotals } from "@/components/checkout/invoice/InvoicePaymentAndTotals";
import { getOrder } from "@/lib/api/orders";
import { guestOrderQuery } from "@/lib/guestOrderAccess";
import { useGuestOrderRef } from "@/hooks/useGuestOrderRef";
import type { ApiOrder, OrderAddressPayload } from "@/types/order";

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function toInvoiceAddress(fullName: string, addr: OrderAddressPayload): InvoiceAddress {
  return {
    fullName,
    address: addr.address,
    suburb: addr.suburb,
    state: addr.state,
    postcode: addr.postcode,
    country: "Australia",
  };
}

export function Invoice() {
  const { orderId, token, ready } = useGuestOrderRef();

  const [order, setOrder] = useState<ApiOrder | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!ready) return;
    if (!orderId || !token) {
      setError("Missing order reference — this link looks incomplete.");
      setLoading(false);
      return;
    }

    let cancelled = false;
    getOrder(orderId, token)
      .then((res) => {
        if (!cancelled) setOrder(res.data);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Could not load this invoice.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [orderId, token, ready]);

  const banner = <PageBanner title="Tax Invoice" breadcrumbs={[{ label: "Invoice" }]} image={PAGE_BANNER_IMAGES.checkout} className="print:hidden" />;

  if (loading) {
    return (
      <div className="min-h-screen bg-bg">
        {banner}
        <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <CheckoutStatusMessage icon={Loader2} spin title="Loading invoice…" />
        </main>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-bg">
        {banner}
        <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <CheckoutStatusMessage icon={AlertTriangle} tone="danger" title="Couldn't load this invoice">
            {error ?? "Invoice not found."}
          </CheckoutStatusMessage>
        </main>
      </div>
    );
  }

  const items: InvoiceItem[] = order.items.map((item) => ({
    sku: item.sku,
    name: item.name,
    quantity: item.quantity,
    unitPrice: item.unit_price / 100,
  }));

  const isPaid = order.status !== "pending_payment" && order.status !== "cancelled";
  const paymentMethod = {
    brand: order.payment?.card_brand ? capitalize(order.payment.card_brand) : "Card",
    last4: order.payment?.card_last4 ?? "----",
  };

  return (
    <div className="min-h-screen bg-bg">
      {banner}
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-16 sm:px-6 lg:px-8 print:max-w-none print:p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Button asChild variant="outline" size="sm">
            <Link to={`/checkout/confirmation?${orderId && token ? guestOrderQuery(orderId, token) : ""}`}>
              <ArrowLeft className="h-4 w-4" />
              Back to Confirmation
            </Link>
          </Button>
          <Button size="sm" variant="dark" onClick={() => window.print()}>
            <Printer className="h-4 w-4" />
            Print Invoice
          </Button>
        </div>

        <InvoiceTitleBlock
          invoiceNumber={order.order_number}
          orderReference={order.order_number}
          date={order.created_at}
          isPaid={isPaid}
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {order.shipping_address ? (
            <>
              <InvoiceAddressCard
                label="Bill To"
                address={toInvoiceAddress(order.customer.name, order.billing_address ?? order.shipping_address)}
              />
              <InvoiceAddressCard label="Ship To" address={toInvoiceAddress(order.customer.name, order.shipping_address)} />
            </>
          ) : (
            <InvoicePickupCard customerName={order.customer.name} />
          )}
        </div>

        <InvoiceItemsTable items={items} />

        <InvoicePaymentAndTotals
          paymentMethod={paymentMethod}
          subtotal={order.subtotal / 100}
          taxAmount={order.tax_amount / 100}
          shipping={order.shipping_cost / 100}
          total={order.total / 100}
          deliveryMethod={order.delivery_method}
        />
      </main>
    </div>
  );
}

export default Invoice;
