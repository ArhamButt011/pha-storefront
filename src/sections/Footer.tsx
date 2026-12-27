import { useState } from "react";
import { SendHorizontal } from "lucide-react";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/common/BrandLogo";
import { PhoneLink } from "@/components/common/PhoneLink";
import { SocialLinks } from "@/components/common/SocialLinks";
import { FooterLinkList, type FooterLink } from "@/components/layout/FooterLinkList";
import { FooterRecentPosts } from "@/components/layout/FooterRecentPosts";
import { PaymentBrandLogo } from "@/components/product/PaymentBrandLogo";
import { Input } from "@/components/ui/input";
import { subscribeNewsletter } from "@/lib/api/newsletter";
import { STORE_ADDRESS, SUPPORT_EMAIL, SUPPORT_PHONE, SUPPORT_PHONE_DISPLAY } from "@/constants/contact";
import { RETURNS_PATH } from "@/constants/customerRequests";
import { TRACK_ORDER_PATH } from "@/constants/orderTracking";
import { ACCEPTED_CARD_BRANDS, BNPL_OPTIONS } from "@/constants/payments";
import { BLOG_PATH, CONTENT_PAGE_PATH, VEHICLES_PATH } from "@/constants/seo";
import { useSeo } from "@/context/SeoContext";

const MAIN_MENU: FooterLink[] = [
  { label: "Shop All Parts", to: "/shop" },
  { label: "Shop by Category", to: "/categories" },
  { label: "Shop by Vehicle", to: VEHICLES_PATH },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
  { label: "Blog", to: BLOG_PATH },
  { label: "Track Your Order", to: TRACK_ORDER_PATH },
  { label: "Returns and Warranty", to: RETURNS_PATH },
  { label: "Returns Policy", to: "/returns-policy" },
  { label: "Shipping Policy", to: "/shipping-policy" },
];

const PAYMENT_BRANDS = [...ACCEPTED_CARD_BRANDS, ...BNPL_OPTIONS.map((o) => o.brand)];

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { footer_pages: footerPages } = useSeo();
  // Dashboard footer pages follow the fixed links, minus same-named ones.
  const fixedLabels = new Set(MAIN_MENU.map((l) => l.label.toLowerCase()));
  const extraLinks = footerPages
    .filter((p) => !fixedLabels.has(p.title.trim().toLowerCase()))
    .map((p) => ({ label: p.title, to: `${CONTENT_PAGE_PATH}/${p.slug}` }));
  const menuLinks = [...MAIN_MENU, ...extraLinks];

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setSubmitting(true);
    try {
      const res = await subscribeNewsletter({ email: email.trim() });
      toast.success(res.message || "Subscribed successfully.");
      setEmail("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Couldn't subscribe. Please try again.";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer id="contact" className="relative overflow-hidden bg-ink text-ink-fg">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-site px-4 pt-28 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[19rem_12rem_17rem_1fr] lg:gap-6 xl:gap-12">
          <div>
            <BrandLogo singleLine />
            <p className="mt-6 leading-relaxed font-medium text-ink-subtle">
              Your destination for genuine and aftermarket automotive parts. Explore our extensive range of vehicle components with Australia-wide delivery from Campbellfield, Melbourne.
            </p>
            <PhoneLink prefix="Call :" size="lg" className="mt-7 text-ink-fg" />
            <SocialLinks className="mt-7" />
          </div>

          <FooterLinkList title="Main Menu" links={menuLinks} />
          <FooterRecentPosts />

          <div>
            <h4 className="mb-7 font-display text-card font-bold">Newsletter</h4>
            <p className="leading-relaxed font-medium text-ink-subtle">Subscribe for new arrivals and offers. Unsubscribe at any time.</p>
            <form onSubmit={handleSubscribe} className="relative mt-5">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={submitting}
                aria-label="Email address"
                className="rounded-none border-0 border-b border-ink-border bg-transparent px-0 pr-10 text-base text-ink-fg shadow-none placeholder:text-ink-subtle focus:border-accent focus:ring-0"
              />
              <Button
                variant="bare"
                type="submit"
                disabled={submitting}
                aria-label="Subscribe"
                className="absolute top-1/2 right-0 -translate-y-1/2 text-accent transition-transform hover:translate-x-1 disabled:opacity-50"
              >
                <SendHorizontal className="h-6 w-6 fill-accent" />
              </Button>
            </form>
            <p className="mt-6 leading-relaxed font-medium text-ink-subtle">
              {STORE_ADDRESS}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="block transition-colors hover:text-accent">
                {SUPPORT_EMAIL}
              </a>
              <a href={`tel:${SUPPORT_PHONE}`} className="block transition-colors hover:text-accent">
                {SUPPORT_PHONE_DISPLAY}
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="relative border-t border-ink-border">
        <div className="mx-auto flex max-w-site flex-col items-center justify-between gap-4 px-4 py-7 sm:px-6 md:flex-row lg:px-8">
          <p className="text-center font-semibold text-ink-subtle md:text-left">
            © Copyright {new Date().getFullYear()} <span className="text-accent">Parts Hub Australia</span>. {" "}
            <span className="whitespace-nowrap">
              Powered by{" "}
              <a href="https://partsmanager.com.au/" target="_blank" rel="noreferrer" className="text-accent hover:underline">
                Parts Manager
              </a>
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {PAYMENT_BRANDS.map((brand) => (
              <PaymentBrandLogo key={brand} brand={brand} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
