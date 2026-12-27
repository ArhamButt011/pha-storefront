import { useState } from "react";
import { Link } from "react-router-dom";
import type { Route } from "./+types/Returns";
import { OrderLookupForm } from "@/components/common/OrderLookupForm";
import { PageBanner } from "@/components/common/PageBanner";
import { PolicyContactCard } from "@/components/common/PolicyContactCard";
import { SentMessage } from "@/components/common/SentMessage";
import { ReturnRequestForm } from "@/components/returns/ReturnRequestForm";
import { RETURNS_PATH } from "@/constants/customerRequests";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { findReturnableOrder } from "@/lib/api/customerRequests";
import { buildMeta } from "@/lib/seo";
import type { ReturnableOrder } from "@/types/customerRequest";

export function meta({ matches }: Route.MetaArgs) {
  return buildMeta(matches, { title: "Returns and Warranty", path: RETURNS_PATH, seo: { noindex: true } });
}

export default function Returns() {
  const [found, setFound] = useState<{ order: ReturnableOrder; email: string } | null>(null);
  const [sent, setSent] = useState(false);

  return (
    <main>
      <PageBanner
        title="Returns and Warranty"
        breadcrumbs={[{ label: "Returns" }]}
        description="Send something back or make a warranty claim."
        image={PAGE_BANNER_IMAGES.policy}
      />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
        <section className="rounded-lg border border-border bg-bg p-6 shadow-soft sm:p-8">
          {found && sent ? (
            <SentMessage>
              <h2 className="font-display text-2xl font-bold text-fg">Request sent</h2>
              <p className="text-fg-muted">We'll email {found.email} with what to do next. Please don't send anything back until then.</p>
            </SentMessage>
          ) : found ? (
            <ReturnRequestForm {...found} onBack={() => setFound(null)} onSent={() => setSent(true)} />
          ) : (
            <OrderLookupForm
              title="Find your order"
              submitLabel="Find order"
              onLookup={async (lookup) => setFound({ order: (await findReturnableOrder(lookup)).data, email: lookup.email })}
            />
          )}
        </section>
        <p className="text-center text-fg-muted">
          Not sure if it can go back?{" "}
          <Link to="/returns-policy" className="font-semibold text-fg underline underline-offset-2 hover:text-accent">
            Read our returns policy
          </Link>
        </p>
        <PolicyContactCard message="Can't find your order number? Get in touch and we'll help." />
      </div>
    </main>
  );
}
