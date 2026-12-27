import type { Route } from "./+types/ReturnsPolicy";
import { buildMeta } from "@/lib/seo";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { RETURNS_PATH } from "@/constants/customerRequests";
import { PageBanner } from "@/components/common/PageBanner";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { PolicyContactCard } from "@/components/common/PolicyContactCard";
import { PolicySection } from "@/components/common/PolicySection";
import { RETURNS_POLICY_POINTS } from "@/constants/returnsPolicy";

// Static content, no loader; still gets meta since it's worth indexing.
export function meta({ matches }: Route.MetaArgs) {
  return buildMeta(matches, {
    title: "Returns Policy",
    description: "Parts Hub Australia returns policy: the 30-day return window, condition requirements and how refunds are processed.",
    path: "/returns-policy",
    pageKey: "returns_policy",
  });
}

export default function ReturnsPolicy() {
  return (
    <main>
      <PageBanner
        title="Returns Policy"
        breadcrumbs={[{ label: "Returns Policy" }]}
        description="How returns work: eligibility, condition requirements and refunds."
        image={PAGE_BANNER_IMAGES.policy}
      />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
        <PolicySection points={RETURNS_POLICY_POINTS} />
        <Button asChild>
          <Link to={RETURNS_PATH}>Start a return</Link>
        </Button>
        <PolicyContactCard message="Questions about a return? Get in touch and we'll help." />
      </div>
    </main>
  );
}
