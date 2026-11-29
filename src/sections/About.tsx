import { useState } from "react";
import { Link } from "react-router-dom";
import { BadgeCheck, Disc3, Plus } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { ABOUT_IMAGES, ABOUT_POINTS, ABOUT_TABS } from "@/constants/home";
import { STOCKED_MAKES } from "@/constants/makes";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const TAB_OPTIONS = ABOUT_TABS.map((t) => ({ value: t.key, label: t.label }));
// Derived from the makes list so it never drifts from what we show.
const HIGHLIGHT = { value: `${STOCKED_MAKES.length}+`, label: "Makes covered" };

/** Photo collage with a stat tile, story tabs and a checklist. */
export function About() {
  const [tab, setTab] = useState(ABOUT_TABS[0].key);
  const collageRef = useScrollReveal<HTMLDivElement>(0.15);
  const textRef = useScrollReveal<HTMLDivElement>(0.15);
  const active = ABOUT_TABS.find((t) => t.key === tab) ?? ABOUT_TABS[0];

  return (
    <section id="about" className="overflow-hidden py-28">
      <div className="mx-auto grid max-w-site items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div ref={collageRef} className="reveal grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-4">
            <img src={ABOUT_IMAGES.top} alt="Genuine LED headlight" loading="lazy" className="ml-auto h-53 w-4/5 rounded-2xl object-cover" />
            <img src={ABOUT_IMAGES.bottom} alt="Brake disc rotor and caliper" loading="lazy" className="h-78 w-full rounded-2xl object-cover" />
          </div>
          <div className="flex flex-col gap-4">
            <img src={ABOUT_IMAGES.tall} alt="Mechanic fitting a replacement part" loading="lazy" className="h-100 w-full rounded-2xl object-cover" />
            <div className="rounded-2xl bg-accent p-2.5 text-accent-fg">
              <div className="flex h-39 flex-col justify-center rounded-xl border border-dashed border-accent-fg/50 px-4 sm:px-8">
                <p className="flex items-center gap-2 font-display text-3xl font-bold sm:text-section">
                  <Disc3 className="hidden h-12 w-12 sm:block" strokeWidth={1.4} />
                  {HIGHLIGHT.value}
                </p>
                <p className="mt-1 font-display text-lg leading-tight font-bold sm:text-2xl">{HIGHLIGHT.label}</p>
              </div>
            </div>
          </div>
        </div>

        <div ref={textRef} className="reveal">
          <SectionHeading
            eyebrow="About us"
            title="About Parts Hub Australia"
            description="Parts Hub Australia is your destination for automotive parts and replacement components, offering a diverse range of genuine and aftermarket parts across various vehicle makes and models."
          />
          <Tabs options={TAB_OPTIONS} value={tab} onValueChange={setTab} className="mt-8" />
          <p className="mt-6 leading-relaxed text-fg-muted">{active.body}</p>
          <ul className="mt-6 space-y-4">
            {ABOUT_POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 font-medium text-fg-muted">
                <BadgeCheck className="h-5 w-5 shrink-0 fill-accent text-bg" />
                {p}
              </li>
            ))}
          </ul>
          <Button asChild variant="dark" className="mt-12">
            <Link to="/about">
              More About Us <Plus className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
