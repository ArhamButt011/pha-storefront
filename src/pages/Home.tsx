import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import type { Route } from "./+types/Home";
import { SaleTicker } from "@/components/layout/SaleTicker";
import { useStorefrontContent } from "@/context/StorefrontContentContext";
import { About } from "@/sections/About";
import { Brands } from "@/sections/Brands";
import { Categories } from "@/sections/Categories";
import { ContactBand } from "@/sections/ContactBand";
import { Hero } from "@/sections/Hero";
import { HeroCarousel } from "@/sections/HeroCarousel";
import { HowItWorks } from "@/sections/HowItWorks";
import { Products } from "@/sections/Products";
import { RecentPosts } from "@/sections/RecentPosts";
import { TrustBar } from "@/sections/TrustBar";
import { VehicleSelector } from "@/sections/VehicleSelector";
import { WhyChooseUs } from "@/sections/WhyChooseUs";
import { getCategories } from "@/lib/api/categories";
import { getProducts } from "@/lib/api/product";
import { listArticles } from "@/lib/api/seo";
import { getCategoryImage } from "@/lib/categoryImages";
import { buildMeta, getLayoutSeo, getOrigin } from "@/lib/seo";
import { mapApiProductToProduct } from "@/utils/mapApiProduct";
import {
  HOME_CATEGORIES_COUNT,
  HOME_CATEGORY_POOL,
  HOME_PRODUCTS_COUNT,
  HOME_RECENT_POSTS_COUNT,
} from "@/constants/home";
import type { CategoryWithImage } from "@/types/category";
import type { ArticleCard } from "@/types/seo";

export async function loader({ request }: Route.LoaderArgs) {
  const [categoriesRes, productsRes, recentPosts] = await Promise.all([
    getCategories({ limit: HOME_CATEGORY_POOL, page: 1 }),
    getProducts({ page: 1, limit: HOME_PRODUCTS_COUNT }),
    // The blog is optional on the home page, so a failure just hides it.
    listArticles(1)
      .then((res): ArticleCard[] => res.data.items.slice(0, HOME_RECENT_POSTS_COUNT))
      .catch((): ArticleCard[] => []),
  ]);

  // Best-stocked first; empty ones only when nothing reports a count.
  const ranked = [...categoriesRes.data.items].sort((a, b) => b.product_count - a.product_count);
  const stocked = ranked.filter((cat) => cat.product_count > 0);
  const featuredCategories: CategoryWithImage[] = (stocked.length ? stocked : ranked)
    .slice(0, HOME_CATEGORIES_COUNT)
    .map((cat, index) => ({ ...cat, img: getCategoryImage(cat.slug, index) }));

  return {
    featuredCategories,
    featuredProducts: productsRes.data.items.map(mapApiProductToProduct),
    recentPosts,
    origin: getOrigin(request),
  };
}


export function meta({ matches }: Route.MetaArgs) {
  const { seo } = getLayoutSeo(matches);
  return buildMeta(matches, {
    title: `Genuine & Aftermarket Car Parts Online | ${seo.site_name}`,
    rawTitle: true,
    path: "/",
    pageKey: "home",
  });
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { hash } = useLocation();
  const { hero_slides, hero_settings, flash_sale } = useStorefrontContent();

  useEffect(() => {
    if (!hash) return;
    const el = document.querySelector(hash);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash]);

  return (
    <main>
      {hero_slides.length > 0 ? (
        <>
          <HeroCarousel slides={hero_slides} settings={hero_settings} sale={flash_sale} />
          <VehicleSelector />
        </>
      ) : (
        <Hero />
      )}
      <TrustBar />
      <Brands />
      {flash_sale && <SaleTicker sale={flash_sale} />}
      <Categories categories={loaderData.featuredCategories} />
      <Products products={loaderData.featuredProducts} />
      <About />
      <HowItWorks />
      <ContactBand />
      <WhyChooseUs />
      <RecentPosts articles={loaderData.recentPosts} />
    </main>
  );
}
