import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, Search, ShoppingCart, X } from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { PhoneLink } from "@/components/common/PhoneLink";
import { CartLink } from "@/components/layout/CartLink";
import { HeaderSearchPanel } from "@/components/layout/HeaderSearchPanel";
import { NavLinkItem } from "@/components/layout/NavLinkItem";
import { HeaderSearchBar } from "@/components/search/HeaderSearchBar";
import { Button } from "@/components/ui/button";
import { useInquiryModal } from "@/context/InquiryModalContext";
import { useVehicle } from "@/context/VehicleContext";
import { useCart } from "@/hooks/useCart";
import { BLOG_PATH } from "@/constants/seo";
import { cn } from "@/utils/cn";

interface Props {
  // Sits below the fixed AnnouncementBar (h-9) when one is showing.
  offsetForAnnouncement?: boolean;
}

const NAV_LINKS = [
  { label: "Shop by Category", href: "/categories" },
  { label: "Shop", href: "/shop" },
  { label: "Blog", href: BLOG_PATH },
  { label: "About Us", href: "/about" },
];

// The drawer also reaches Contact, which the slim desktop bar leaves out.
const MOBILE_LINKS = [...NAV_LINKS, { label: "Contact Us", href: "/contact" }, { label: "Cart", href: "/cart" }];

const ICON_BUTTON = "flex h-11 w-11 items-center justify-center text-ink-fg transition-colors hover:text-accent";

export function Navbar({ offsetForAnnouncement = false }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { totalItems: cartCount } = useCart();
  const { setVehicle } = useVehicle();
  const { openInquiry } = useInquiryModal();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setSearchOpen(false), [pathname]);

  // Transparent over the home hero; solid elsewhere, on scroll or searching.
  const solid = scrolled || searchOpen || pathname !== "/";

  function handleNavClick(href: string) {
    if (href === "/shop") setVehicle(null);
  }

  return (
    <>
      <header
        className={cn(
          "fixed z-50 w-full transition-colors duration-300",
          offsetForAnnouncement ? "top-9" : "top-0",
          solid ? "bg-ink shadow-card" : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-20 max-w-site items-center gap-8 px-4 sm:px-6 lg:px-8">
          <BrandLogo compact singleLine />

          <nav className="ml-auto hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((l) => (
              <NavLinkItem
                key={l.href}
                href={l.href}
                label={l.label}
                onClick={() => handleNavClick(l.href)}
                className="nav-link font-display text-base font-bold whitespace-nowrap text-ink-fg uppercase transition-colors hover:text-accent"
              />
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1 lg:ml-2">
            <Button
              variant="bare"
              type="button"
              onClick={() => setSearchOpen((o) => !o)}
              aria-label={searchOpen ? "Close search" : "Search parts"}
              aria-expanded={searchOpen}
              className={ICON_BUTTON}
            >
              {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
            </Button>
            <CartLink className="text-ink-fg hover:text-accent" />
            <Button variant="bare" type="button" className={cn(ICON_BUTTON, "lg:hidden")} onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>

        <HeaderSearchPanel open={searchOpen} onClose={() => setSearchOpen(false)} />
      </header>

      {menuOpen && <div className="fixed inset-0 z-40 bg-scrim/60 backdrop-blur-sm lg:hidden" onClick={() => setMenuOpen(false)} />}

      <div className={cn("mobile-menu fixed top-0 right-0 z-50 flex h-full w-80 flex-col bg-ink p-6 lg:hidden", menuOpen && "open")}>
        <div className="mb-6 flex items-center justify-between">
          <BrandLogo onClick={() => setMenuOpen(false)} />
          <Button variant="bare" type="button" onClick={() => setMenuOpen(false)} className={ICON_BUTTON} aria-label="Close menu">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <HeaderSearchBar className="mb-6 w-full" onNavigate={() => setMenuOpen(false)} />

        <nav className="flex flex-col">
          {MOBILE_LINKS.map((l) => (
            <NavLinkItem
              key={l.href}
              href={l.href}
              onClick={() => {
                handleNavClick(l.href);
                setMenuOpen(false);
              }}
              label={
                <>
                  <span className="flex items-center gap-2">
                    {l.href === "/cart" && <ShoppingCart className="h-5 w-5" />}
                    {l.label}
                  </span>
                  {l.href === "/cart" && cartCount > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-xs font-bold text-accent-fg">
                      {cartCount}
                    </span>
                  )}
                </>
              }
              className="flex items-center justify-between border-b border-ink-border py-3.5 font-display text-lg font-bold text-ink-fg uppercase transition-colors hover:text-accent"
              activeClassName="text-accent"
            />
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-5">
          <PhoneLink className="text-ink-fg" />
          <Button
            className="w-full"
            onClick={() => {
              setMenuOpen(false);
              openInquiry();
            }}
          >
            Enquire Now
          </Button>
        </div>
      </div>
    </>
  );
}
