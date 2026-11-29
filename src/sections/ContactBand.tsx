import { Plus } from "lucide-react";
import { PhoneLink } from "@/components/common/PhoneLink";
import { Button } from "@/components/ui/button";
import { useInquiryModal } from "@/context/InquiryModalContext";
import { CONTACT_BAND_IMAGE } from "@/constants/home";

/** "Need help" band: framed photo, phone number and an enquiry CTA. */
export function ContactBand() {
  const { openInquiry } = useInquiryModal();

  return (
    <section className="relative overflow-hidden border-t border-ink-border bg-ink text-ink-fg">
      <div className="absolute inset-0 bg-accent/10" />
      <div className="dot-grid absolute inset-y-0 right-0 w-1/3 opacity-60" />
      <div className="relative mx-auto grid max-w-site items-center gap-10 px-4 py-11 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-12 lg:px-8">
        <div className="flex items-center gap-10">
          <div className="relative hidden h-47 w-42 shrink-0 sm:block">
            <span className="absolute -right-2.5 -bottom-2.5 h-full w-full rounded-lg bg-accent" />
            <img src={CONTACT_BAND_IMAGE} alt="Steering wheel and dashboard" loading="lazy" className="relative h-full w-full rounded-lg border-4 border-ink-fg object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold lg:text-4xl">Need Help Finding the Right Part?</h2>
            <p className="mt-4 text-ink-muted">
              Not sure which part is compatible with your vehicle? Get in touch with our team.
            </p>
            <PhoneLink variant="rule" className="mt-4 text-ink-fg" />
          </div>
        </div>
        <span className="hidden h-37 w-px bg-ink-border lg:block" />
        <div>
          <p className="text-lg leading-relaxed text-ink-muted">
            Share your <strong className="text-ink-fg">vehicle details or part number</strong>, and we&apos;ll help you
            find the right product.
          </p>
          <Button className="mt-6" onClick={openInquiry}>
            Contact Our Team <Plus className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
