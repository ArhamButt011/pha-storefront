import { Plus } from "lucide-react";
import type { Route } from "./+types/Contact";
import { ContactDetailsCard } from "@/components/common/ContactDetailsCard";
import { PageBanner } from "@/components/common/PageBanner";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { CONTACT_INTRO, CONTACT_META_DESCRIPTION } from "@/constants/about";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { useInquiryModal } from "@/context/InquiryModalContext";
import { buildMeta } from "@/lib/seo";

export function meta({ matches }: Route.MetaArgs) {
  return buildMeta(matches, {
    title: "Contact Us",
    description: CONTACT_META_DESCRIPTION,
    path: "/contact",
    pageKey: "contact",
  });
}

export default function Contact() {
  const { openInquiry } = useInquiryModal();

  return (
    <main>
      <PageBanner
        title="Contact Us"
        breadcrumbs={[{ label: "Contact Us" }]}
        description="Help finding the right automotive part for your vehicle."
        image={PAGE_BANNER_IMAGES.default}
      />

      <section className="py-24">
        <div className="mx-auto grid max-w-site items-start gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
          <div>
            <SectionHeading eyebrow="We're here to help" title="Need Help Finding the Right Part?" description={CONTACT_INTRO} />
            <Button className="mt-10" onClick={openInquiry}>
              Contact Our Team <Plus className="h-5 w-5" />
            </Button>
          </div>
          <ContactDetailsCard />
        </div>
      </section>
    </main>
  );
}
