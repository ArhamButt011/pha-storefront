import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import type { Route } from "./+types/About";
import { FeatureCard } from "@/components/common/FeatureCard";
import { PageBanner } from "@/components/common/PageBanner";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { ABOUT_META_DESCRIPTION, ABOUT_PARAGRAPHS } from "@/constants/about";
import { ABOUT_IMAGES, WHY_CHOOSE_REASONS } from "@/constants/home";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { buildMeta } from "@/lib/seo";
import { ContactBand } from "@/sections/ContactBand";

export function meta({ matches }: Route.MetaArgs) {
  return buildMeta(matches, {
    title: "About Us",
    description: ABOUT_META_DESCRIPTION,
    path: "/about",
    pageKey: "about",
  });
}

export default function About() {
  return (
    <main>
      <PageBanner
        title="About Us"
        breadcrumbs={[{ label: "About Us" }]}
        description="Genuine and aftermarket automotive parts, supplied Australia-wide from Melbourne."
        image={PAGE_BANNER_IMAGES.default}
      />

      <section className="py-24">
        <div className="mx-auto grid max-w-site items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading eyebrow="Who we are" title="About Parts Hub Australia" />
            <div className="mt-8 space-y-5 leading-relaxed text-fg-muted">
              {ABOUT_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/shop">
                  Shop All Parts <Plus className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="dark">
                <Link to="/categories">Shop by Category</Link>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src={ABOUT_IMAGES.top}
              alt="Automotive headlight"
              loading="lazy"
              className="h-72 w-full rounded-2xl object-cover"
            />
            <img
              src={ABOUT_IMAGES.tall}
              alt="Mechanic fitting a replacement part"
              loading="lazy"
              className="mt-12 h-72 w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-bg-2 py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <SectionHeading align="center" eyebrow="Why shop with us" title="Why Choose Parts Hub Australia?" />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {WHY_CHOOSE_REASONS.map((r) => (
              <FeatureCard key={r.title} icon={r.icon} title={r.title} description={r.description} />
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </main>
  );
}
