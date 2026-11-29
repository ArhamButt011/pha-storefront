import { useMemo, useState } from "react";
import { redirect } from "react-router";
import type { Route } from "./+types/BundlesListing";
import { buildMeta } from "@/lib/seo";
import { PageBanner } from "@/components/common/PageBanner";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { BundlesHero } from "@/components/bundles/BundlesHero";
import { BundleCard } from "@/components/bundles/BundleCard";
import { WhyChooseBundles } from "@/components/bundles/WhyChooseBundles";
import { BUNDLES } from "@/data/bundles";
import { MAKES } from "@/data/vehicles";

// NOTE: bundles are sample data, so the page redirects until real ones exist.
export function loader() {
  return redirect("/shop", 301);
}

export function meta({ matches }: Route.MetaArgs) {
  return buildMeta(matches, {
    title: "Popular Bundles",
    description: "Curated performance part bundles for popular makes, built to fit together and priced to bundle.",
    path: "/bundles",
    pageKey: "bundles",
  });
}

export default function BundlesListing() {
  const [vehicleValue, setVehicleValue] = useState("");
  const [appliedMake, setAppliedMake] = useState<string | null>(null);

  function handleFilter() {
    const make = MAKES.find((m) => vehicleValue.startsWith(m));
    setAppliedMake(make ?? null);
  }

  const bundles = useMemo(() => {
    if (!appliedMake) return BUNDLES;
    return BUNDLES.filter((b) => b.fits === "all" || b.fits.includes(appliedMake));
  }, [appliedMake]);

  return (
    <>
      <PageBanner
        title="Popular Bundles"
        breadcrumbs={[{ label: "Popular Bundles" }]}
        description="Curated kits of parts built to fit together and priced to bundle."
        image={PAGE_BANNER_IMAGES.shop}
      />

      <main className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
        <BundlesHero vehicleValue={vehicleValue} onVehicleChange={setVehicleValue} onFilter={handleFilter} />

        <div className="mt-12">
          {bundles.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {bundles.map((b) => (
                <BundleCard key={b.id} bundle={b} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg bg-bg-2 px-6 py-16 text-center text-fg-muted">
              No bundles match that vehicle yet — check back soon.
            </div>
          )}
        </div>
      </main>

      <section className="bg-bg-2 py-20 lg:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <WhyChooseBundles />
        </div>
      </section>
    </>
  );
}
