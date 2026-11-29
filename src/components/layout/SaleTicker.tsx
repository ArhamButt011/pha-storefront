import { Zap } from "lucide-react";
import { CountdownTiles } from "@/components/common/CountdownTiles";
import { promoThemeStyle, saleTickerText } from "@/utils/flashSale";
import { TICKER_DURATION_SECONDS } from "@/constants/storefront";
import type { FlashSale } from "@/types/storefront";
import { cn } from "@/utils/cn";

// animate-marquee shifts by -50%, so the repeat count must stay even.
const REPEATS = 6;

export function SaleTicker({ sale, className }: { sale: FlashSale; className?: string }) {
  const text = saleTickerText(sale);
  const theme = promoThemeStyle(sale.ticker_theme, sale.ticker_bg_color, sale.ticker_text_color);

  return (
    <div
      className={cn("relative z-10 flex items-stretch overflow-hidden shadow-glow", theme.className, className)}
      style={theme.style}
    >
      <div className="z-10 flex shrink-0 items-center gap-3 bg-scrim/40 px-4 py-2 backdrop-blur-sm sm:px-6">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-on-media opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-on-media" />
        </span>
        <span className="hidden font-display text-sm font-bold tracking-wide text-on-media uppercase sm:block">Flash sale</span>
        {sale.show_countdown && <CountdownTiles endsAt={sale.ends_at} size="sm" />}
      </div>
      <div className="min-w-0 flex-1 overflow-hidden">
        <div
          className="flex w-max animate-marquee items-center gap-10 py-3 font-display text-base font-bold tracking-wide uppercase"
          style={{ animationDuration: `${TICKER_DURATION_SECONDS[sale.ticker_speed]}s` }}
        >
          {Array.from({ length: REPEATS }, (_, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              {text}
              <Zap className="h-4 w-4 fill-current" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
