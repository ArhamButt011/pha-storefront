import { MapPin } from "lucide-react";
import { HOME_HERO_IMAGE } from "@/constants/home";
import { BACKDROP_SIZES } from "@/constants/storefront";
import { backdropSrcSet } from "@/utils/backdropImage";
import { VehicleSelector } from "@/sections/VehicleSelector";

/** Full-width, centred hero: heading, intro and the part finder. */
export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-ink pt-36 pb-20 lg:pt-44 lg:pb-28">
      <img
        src={HOME_HERO_IMAGE}
        srcSet={backdropSrcSet(HOME_HERO_IMAGE)}
        sizes={BACKDROP_SIZES}
        alt="Car raised on a hoist in an automotive workshop"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Even dark wash so white text reads anywhere on the photo. */}
      <div className="absolute inset-0 bg-ink/70" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="relative mx-auto max-w-site px-4 text-center sm:px-6 lg:px-8">
        <p className="inline-flex items-center gap-2 rounded-full border border-ink-border bg-ink/60 px-4 py-1.5 text-sm font-medium text-ink-muted">
          <MapPin className="h-4 w-4 text-accent" />
          Campbellfield, Melbourne · Delivering Australia-wide
        </p>
        <h1 className="mx-auto mt-6 max-w-4xl font-display text-4xl leading-tight font-bold text-ink-fg sm:text-5xl lg:text-6xl">
          Genuine &amp; aftermarket <span className="text-accent">car parts</span>, delivered Australia-wide
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">
          Genuine and aftermarket parts for a wide range of vehicle makes and models, from lighting and exterior
          components to engine, suspension and mechanical parts.
        </p>
        <div className="mx-auto mt-10 max-w-5xl text-left">
          <VehicleSelector embedded />
        </div>
      </div>
    </section>
  );
}
