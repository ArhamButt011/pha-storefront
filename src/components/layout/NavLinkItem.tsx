import { useEffect, useState, type ReactNode } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/utils/cn";

interface Props {
  href: string;
  label: ReactNode;
  onClick?: () => void;
  className?: string;
  activeClassName?: string;
}

export function NavLinkItem({ href, label, onClick, className, activeClassName }: Props) {
  const [basePath, hash] = href.split("#");
  const isHashLink = Boolean(hash);
  const { pathname } = useLocation();
  const [sectionInView, setSectionInView] = useState(false);

  useEffect(() => {
    if (!isHashLink) return;

    // Only spy on the section's own page; "/#about" implies "/".
    if (pathname !== (basePath || "/")) {
      setSectionInView(false);
      return;
    }

    const el = document.getElementById(hash);
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setSectionInView(entry.isIntersecting),
      // Minus the fixed header; in view once past the vertical midpoint.
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isHashLink, hash, basePath, pathname]);

  return (
    <NavLink
      to={href}
      end={href === "/"}
      onClick={onClick}
      className={({ isActive }) => {
        const active = isHashLink ? sectionInView : isActive;
        return cn(
          className,
          active && "nav-link-active",
          active && (activeClassName ?? "text-accent")
        );
      }}
    >
      {label}
    </NavLink>
  );
}