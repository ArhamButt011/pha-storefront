import type { ReactNode } from "react";
import { useLocation, useRouteLoaderData } from "react-router";
import { Breadcrumb, type BreadcrumbItem } from "@/components/common/Breadcrumb";
import { LAYOUT_ROUTE_ID } from "@/constants/seo";
import { PAGE_BANNER_IMAGES } from "@/constants/storefront";
import { buildBreadcrumbJsonLd, safeJsonLd } from "@/lib/seo";
import type { LayoutSeoData } from "@/types/seo";
import { BACKDROP_SIZES, backdropSrcSet } from "@/utils/backdropImage";
import { cn } from "@/utils/cn";

interface PageBannerProps {
  title: ReactNode;
  // "Home" is prepended automatically.
  breadcrumbs?: BreadcrumbItem[];
  description?: ReactNode;
  image?: string;
  // Off for pages that already emit their own BreadcrumbList JSON-LD.
  structuredData?: boolean;
  // Off where the page has its own main photo to load first.
  imagePriority?: boolean;
  className?: string;
}

/** Dark photo banner with title and breadcrumb that opens every inner page. */
export function PageBanner({
  title,
  breadcrumbs = [],
  description,
  image = PAGE_BANNER_IMAGES.default,
  structuredData = true,
  imagePriority = true,
  className,
}: PageBannerProps) {
  const { pathname } = useLocation();
  const origin = (useRouteLoaderData(LAYOUT_ROUTE_ID) as LayoutSeoData | undefined)?.origin ?? "";
  const items = [{ label: "Home", href: "/" }, ...breadcrumbs];

  return (
    <section className={cn("relative overflow-hidden bg-ink pt-28 pb-8 sm:pt-30 sm:pb-10", className)}>
      <img
        src={image}
        srcSet={backdropSrcSet(image)}
        sizes={BACKDROP_SIZES}
        alt=""
        fetchPriority={imagePriority ? "high" : "low"}
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/20" />
      <div className="relative mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl leading-tight font-bold text-ink-fg sm:text-4xl">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-sm text-ink-muted sm:text-base">{description}</p>}
        <Breadcrumb tone="ink" className="mt-3" items={items} />
      </div>
      {structuredData && origin && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(buildBreadcrumbJsonLd(items, origin, `${origin}${pathname}`)) }}
        />
      )}
    </section>
  );
}
