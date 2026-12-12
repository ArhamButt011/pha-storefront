import type { Route } from "./+types/VehiclesIndex";
import { PageBanner } from "@/components/common/PageBanner";
import { SectionHeading } from "@/components/common/SectionHeading";
import { JsonLd } from "@/components/common/JsonLd";
import { VehicleMakeCard } from "@/components/vehicles/VehicleMakeCard";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { getVehicleLandings } from "@/lib/api/seo";
import { buildItemListJsonLd, buildMeta, getOrigin } from "@/lib/seo";
import { VEHICLES_PATH } from "@/constants/seo";
import { vehiclePath } from "@/utils/shopPaths";

export async function loader({ request }: Route.LoaderArgs) {
  const { data: vehicles } = await getVehicleLandings();
  return { vehicles, origin: getOrigin(request) };
}

export function meta({ data, matches }: Route.MetaArgs) {
  return buildMeta(matches, {
    title: "Shop Car Parts by Vehicle",
    description:
      "Find genuine and aftermarket parts for your make and model: Toyota, Land Rover, Jeep, Mitsubishi and more, shipped Australia-wide from Melbourne.",
    path: VEHICLES_PATH,
    pageKey: "parts",
    // An empty index is a thin page; keep it out until vehicles qualify.
    seo: data?.vehicles.length ? null : { noindex: true },
  });
}

export default function VehiclesIndex({ loaderData }: Route.ComponentProps) {
  const { vehicles, origin } = loaderData;

  return (
    <>
      <PageBanner
        title="Shop by Vehicle"
        breadcrumbs={[{ label: "Shop by Vehicle" }]}
        description="Pick your make and model to see every part we have that fits it."
        image={PAGE_BANNER_IMAGES.shop}
      />

      <main className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
        {vehicles.length > 0 && (
          <JsonLd
            data={buildItemListJsonLd(
              vehicles.map((v) => ({ name: `${v.make} parts`, path: vehiclePath(v.slug) })),
              origin,
            )}
          />
        )}
        <SectionHeading eyebrow="Makes we stock" title="Parts by Make & Model" />
        {vehicles.length > 0 ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((v) => (
              <VehicleMakeCard key={v.slug} vehicle={v} />
            ))}
          </div>
        ) : (
          <p className="mt-12 rounded-lg bg-bg-2 px-6 py-16 text-center text-fg-muted">
            No vehicles listed yet. Browse every part in the shop instead.
          </p>
        )}
      </main>
    </>
  );
}
