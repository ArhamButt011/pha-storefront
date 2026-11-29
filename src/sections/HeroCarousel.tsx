import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FlashSaleCard } from "@/components/common/FlashSaleCard";
import { SliderDots } from "@/components/common/SliderDots";
import { SmartLink } from "@/components/common/SmartLink";
import { HERO_FOCUS_CLASS, HERO_HEIGHT_CLASS, HERO_MOBILE_MEDIA } from "@/constants/storefront";
import type { FlashSale, HeroAlign, HeroSettings, HeroSlide, HeroVertical } from "@/types/storefront";
import { cn } from "@/utils/cn";
import { splitLastWord } from "@/utils/format";

const ALIGN_CLASS: Record<HeroAlign, string> = {
  left: "items-start text-left mr-auto",
  center: "items-center text-center mx-auto",
  right: "items-end text-right ml-auto",
};
// Bottom leaves room for the slide controls and the vehicle selector overlap.
const VERTICAL_CLASS: Record<HeroVertical, string> = {
  top: "items-start pt-32 lg:pt-40",
  center: "items-center",
  bottom: "items-end pb-52",
};

interface HeroCarouselProps {
  slides: HeroSlide[];
  settings: HeroSettings;
  // Live sale, shown as a floating card on wide screens when enabled.
  sale: FlashSale | null;
}

// Dashboard-managed slides, Home falls back to the static Hero.
export function HeroCarousel({ slides, settings, sale }: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;
  const current = index % count;
  const slide = slides[current];
  const dark = slide.text_tone === "dark";
  const autoplay = settings.autoplay && count > 1;
  const intervalMs = settings.interval_seconds * 1000;
  const [titleHead, titleTail] = splitLastWord(slide.title);

  // Depends on index so a manual step restarts the autoplay timer.
  useEffect(() => {
    if (!autoplay || paused) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % count), intervalMs);
    return () => window.clearTimeout(id);
  }, [autoplay, count, index, paused, intervalMs]);

  const step = (delta: number) => setIndex((current + delta + count) % count);
  const arrowClass = cn(
    "h-12 w-12 rounded-none border-2 hover:border-accent hover:bg-accent hover:text-accent-fg",
    dark ? "border-media-ink/30 bg-transparent text-media-ink" : "border-on-media/30 bg-transparent text-on-media",
  );

  return (
    <section
      id="home"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={cn("relative flex overflow-hidden bg-ink pt-24", HERO_HEIGHT_CLASS[settings.height], VERTICAL_CLASS[slide.vertical])}
    >
      {slides.map((s, i) => (
        <div
          key={s._id}
          aria-hidden={i !== current}
          className={cn("absolute inset-0 z-0 transition-opacity duration-1000", i === current ? "opacity-100" : "opacity-0")}
        >
          <picture>
            {s.mobile_image_url && <source media={HERO_MOBILE_MEDIA} srcSet={s.mobile_image_url} />}
            <img
              src={s.image_url}
              alt=""
              className={cn("h-full w-full object-cover", HERO_FOCUS_CLASS[s.image_focus], i === current && "animate-ken-burns")}
              loading={i === 0 ? "eager" : "lazy"}
            />
          </picture>
          {/* Dark text gets a light wash instead of a dark scrim. */}
          <div className={cn("absolute inset-0", s.text_tone === "dark" ? "bg-on-media" : "bg-scrim")} style={{ opacity: s.overlay / 100 }} />
        </div>
      ))}
      {!dark && <div className="absolute inset-0 z-0 bg-gradient-to-r from-ink/85 via-ink/40 to-transparent" />}
      <div className="tread absolute inset-x-0 bottom-0 z-0 h-8 bg-ink/80" />

      <div className="relative z-10 mx-auto flex w-full max-w-site items-center gap-10 px-4 sm:px-6 lg:px-8">
        <div key={slide._id} className={cn("flex max-w-3xl flex-1 animate-fade-up flex-col", ALIGN_CLASS[slide.align])}>
          {slide.badge && <p className="font-display text-xl font-bold text-accent uppercase sm:text-2xl">{slide.badge}</p>}
          <h1
            className={cn(
              "mt-5 font-display text-5xl font-bold uppercase sm:text-6xl xl:text-hero",
              dark ? "text-media-ink" : "text-on-media",
            )}
          >
            {titleHead && <span className="block">{titleHead}</span>}
            <span className="text-accent">{titleTail}</span>
          </h1>
          {slide.subtitle && (
            <p className={cn("mt-6 max-w-132 text-base leading-relaxed sm:text-lg", dark ? "text-media-ink" : "text-on-media")}>
              {slide.subtitle}
            </p>
          )}
          {(slide.cta_label || slide.secondary_cta_label) && (
            <div className={cn("mt-14 flex flex-col gap-3 sm:flex-row", slide.align === "center" && "sm:justify-center")}>
              {slide.cta_label && (
                <Button asChild>
                  <SmartLink to={slide.cta_url || "/shop"}>
                    {slide.cta_label}
                    <Plus className="h-5 w-5" />
                  </SmartLink>
                </Button>
              )}
              {slide.secondary_cta_label && (
                <Button
                  asChild
                  variant="outline"
                  className={cn("border-2", dark ? "border-media-ink text-media-ink" : "border-on-media text-on-media")}
                >
                  <SmartLink to={slide.secondary_cta_url || "/shop"}>{slide.secondary_cta_label}</SmartLink>
                </Button>
              )}
            </div>
          )}
        </div>

        {sale?.show_hero_card && slide.align !== "right" && (
          <FlashSaleCard sale={sale} variant="glass" className="hidden w-80 shrink-0 animate-fade-up xl:block" />
        )}
      </div>

      {count > 1 && (settings.show_dots || settings.show_arrows) && (
        <div className="absolute inset-x-0 bottom-36 z-10 mx-auto flex w-full max-w-site items-center gap-4 px-4 sm:px-6 lg:px-8">
          {settings.show_dots && (
            <SliderDots
              count={count}
              active={current}
              onSelect={setIndex}
              tone={dark ? "dark" : "light"}
              progress={autoplay ? { durationMs: intervalMs, paused, runKey: `${slide._id}-${index}` } : undefined}
            />
          )}
          {settings.show_arrows && (
            <div className="ml-auto flex gap-2">
              <Button type="button" variant="outline" size="icon" aria-label="Previous slide" onClick={() => step(-1)} className={arrowClass}>
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button type="button" variant="outline" size="icon" aria-label="Next slide" onClick={() => step(1)} className={arrowClass}>
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
