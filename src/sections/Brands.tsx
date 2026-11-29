import { MakeLogo } from "@/components/common/MakeLogo";
import { STOCKED_MAKES } from "@/constants/makes";

/** Quiet strip of makes we stock parts for, each linking to its parts. */
export function Brands() {
  return (
    <section id="brands" aria-label="Makes we stock parts for" className="overflow-hidden bg-ink-2 py-8">
      <div className="mx-auto mb-5 max-w-site px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-ink-muted">Parts for popular makes and models</p>
      </div>
      <div className="flex w-max animate-marquee items-center gap-16 pl-16 hover:[animation-play-state:paused]">
        {STOCKED_MAKES.map((make) => (
          <MakeLogo key={make.name} make={make} />
        ))}
        {STOCKED_MAKES.map((make) => (
          <MakeLogo key={`dup-${make.name}`} make={make} decorative />
        ))}
      </div>
    </section>
  );
}
