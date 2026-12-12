import type { Route } from "./+types/ShippingPolicy";
import { buildMeta } from "@/lib/seo";
import { PageBanner } from "@/components/common/PageBanner";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { PolicyContactCard } from "@/components/common/PolicyContactCard";
import { PolicySection } from "@/components/common/PolicySection";
import { SHIPPING_POLICY_SECTIONS } from "@/constants/shippingPolicy";

// Static content, no loader, like ReturnsPolicy.
export function meta({ matches }: Route.MetaArgs) {
  return buildMeta(matches, {
    title: "Shipping Policy",
    description: "Parts Hub Australia shipping policy: dispatch times, Australia-wide delivery costs, tracking and click and collect in Melbourne.",
    path: "/shipping-policy",
    pageKey: "shipping_policy",
  });
}

export default function ShippingPolicy() {
  return (
    <main>
      <PageBanner
        title="Shipping Policy"
        breadcrumbs={[{ label: "Shipping Policy" }]}
        description="Dispatch times, delivery costs, tracking and click & collect."
        image={PAGE_BANNER_IMAGES.policy}
      />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
        {SHIPPING_POLICY_SECTIONS.map((section) => (
          <PolicySection key={section.title} title={section.title} points={section.points} />
        ))}
        <PolicyContactCard message="Have questions about your delivery or collection? Get in touch and we'll be happy to help." />
      </div>
    </main>
  );
}
