import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { FeatureCard } from "@/components/common/FeatureCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { useVehicle } from "@/context/VehicleContext";
import { WHY_CHOOSE_IMAGE, WHY_CHOOSE_REASONS, WHY_CHOOSE_WHEEL } from "@/constants/home";
import { useScrollReveal } from "@/hooks/useScrollReveal";

/** Intro with a wheel badge, wide photo and a stack of ink feature cards. */
export function WhyChooseUs() {
  const textRef = useScrollReveal<HTMLDivElement>(0.15);
  const cardsRef = useScrollReveal<HTMLDivElement>(0.1);
  const { setVehicle } = useVehicle();

  return (
    <section className="overflow-hidden pt-28">
      <div className="mx-auto grid max-w-site gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_26rem] lg:px-8">
        <div ref={textRef} className="reveal flex flex-col">
          <div className="flex items-start justify-between gap-8">
            <div className="max-w-144">
              <SectionHeading
                eyebrow="Why choose us"
                title="Why Choose Parts Hub Australia?"
                description="We make finding automotive parts easier with a diverse product range, competitive pricing and convenient Australia-wide delivery."
              />
              <Button asChild variant="dark" className="mt-12">
                <Link to="/shop" onClick={() => setVehicle(null)}>
                  Shop All Parts <Plus className="h-5 w-5" />
                </Link>
              </Button>
            </div>
            <img
              src={WHY_CHOOSE_WHEEL}
              alt="Alloy wheels on a workshop rack"
              loading="lazy"
              className="float mt-8 hidden h-45 w-45 shrink-0 rounded-full object-cover shadow-card md:block"
            />
          </div>
          <img src={WHY_CHOOSE_IMAGE} alt="Mechanic working in a parts workshop" loading="lazy" className="mt-14 h-72 w-full rounded-2xl object-cover" />
        </div>

        <div ref={cardsRef} className="stagger flex flex-col gap-5">
          {WHY_CHOOSE_REASONS.map((r) => (
            <FeatureCard key={r.title} icon={r.icon} title={r.title} description={r.description} />
          ))}
        </div>
      </div>
    </section>
  );
}
