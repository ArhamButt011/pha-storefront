import { ShieldCheck, Truck } from "lucide-react";
import { FeatureCard } from "@/components/common/FeatureCard";
import { SectionHeading } from "@/components/common/SectionHeading";

const WHY_BUNDLES_IMAGE = "/images/home/parts-boxes.webp";

export function WhyChooseBundles() {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
      <div>
        <SectionHeading
          eyebrow="Why bundles"
          title="Why Choose Bundles?"
          description="Our kits are curated by mechanics and engineers to ensure every essential fix and upgrade is accounted for. No more mid-job hardware store runs. Just pure performance out of the box."
        />
        <img
          src={WHY_BUNDLES_IMAGE}
          alt="Engine bay"
          className="mt-8 aspect-[2.2] w-full rounded-lg object-cover"
          loading="lazy"
        />
      </div>

      <div className="flex flex-col gap-5">
        <FeatureCard
          icon={ShieldCheck}
          title="Guaranteed Fitment"
          description="Enter your VIN and we guarantee the bundle will fit your vehicle or we'll swap it for free."
        />

        <div className="grid grid-cols-2 gap-5">
          <div className="rounded-lg bg-accent p-6 text-accent-fg">
            <div className="font-display text-5xl font-bold">15%</div>
            <p className="mt-2 text-sm font-medium">Average Bundle Savings compared to individual parts.</p>
          </div>
          <div className="rounded-lg bg-bg p-6 shadow-soft">
            <span className="flex h-12 w-12 items-center justify-center rounded-sm bg-ink text-accent">
              <Truck className="h-6 w-6" />
            </span>
            <p className="mt-4 text-sm text-fg-muted">Free Express Shipping on all bundles over $500.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
