import { Maximize, Minimize, X, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

const ICON_BTN = "text-on-media/70 hover:bg-on-media/10 hover:text-on-media";

interface Props {
  current: number;
  total: number;
  isZoomed: boolean;
  onToggleZoom: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onClose: () => void;
}

export function LightboxHeader({
  current,
  total,
  isZoomed,
  onToggleZoom,
  isFullscreen,
  onToggleFullscreen,
  onClose,
}: Props) {
  return (
    <div className="flex items-center justify-between px-4 py-3 font-display text-sm font-semibold tracking-wide text-on-media/70">
      <span>
        {current} / {total}
      </span>
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleZoom}
          className={ICON_BTN}
          aria-label={isZoomed ? "Zoom out" : "Zoom in"}
          aria-pressed={isZoomed}
        >
          {isZoomed ? <ZoomOut className="h-5 w-5" /> : <ZoomIn className="h-5 w-5" />}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleFullscreen}
          className={cn(ICON_BTN, "hidden sm:inline-flex")}
          aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
          aria-pressed={isFullscreen}
        >
          {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
        </Button>
        <Button variant="ghost" size="icon" onClick={onClose} className={ICON_BTN} aria-label="Close">
          <X className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}