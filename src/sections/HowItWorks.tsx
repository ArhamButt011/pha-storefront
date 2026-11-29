import { ProcessStep } from "@/components/common/ProcessStep";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PROCESS_STEPS } from "@/constants/home";
import { useScrollReveal } from "@/hooks/useScrollReveal";

/** Four numbered steps from picking a vehicle to delivery. */
export function HowItWorks() {
  const headRef = useScrollReveal<HTMLDivElement>(0.2);
  const rowRef = useScrollReveal<HTMLDivElement>(0.1);

  return (
    <section className="overflow-hidden bg-bg-2 py-28">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <div ref={headRef} className="reveal">
          <SectionHeading align="center" eyebrow="Simple ordering" title="How It Works" />
        </div>
        <div ref={rowRef} className="stagger mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, i) => (
            <ProcessStep key={step.title} index={i} showArrow={i < PROCESS_STEPS.length - 1} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
}
