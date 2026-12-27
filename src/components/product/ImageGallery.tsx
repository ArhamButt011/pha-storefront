import { useState } from "react";
import { ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import type { ImageSource } from "@/types/image";
import { cn } from "@/utils/cn";
import { HoverZoomImage } from "./HoverZoomImage";
import { ImageLightbox } from "./ImageLightbox";

// Thumbnail rail is w-20 (80px); the 320w variant covers 2x screens.
const THUMB_SIZES = "80px";

// `alt` is the product title, used for photos without their own alt.
export function ImageGallery({ images, alt }: { images: ImageSource[]; alt: string }) {
  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div className="flex h-104 gap-4 sm:h-120 lg:h-136">
      {images.length > 1 && (
        <div className="scrollbar-on-hover flex h-full w-20 shrink-0 flex-col gap-3 overflow-y-auto pr-1">
          {images.map((img, i) => (
            <Button
              variant="bare"
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "aspect-square shrink-0 overflow-hidden rounded-md border-2 bg-bg-2 transition-colors",
                i === active ? "border-accent" : "border-transparent hover:border-fg-muted/40",
              )}
            >
              <ResponsiveImage
                image={img}
                fallbackAlt={`${alt}, photo ${i + 1}`}
                sizes={THUMB_SIZES}
                className="h-full w-full object-contain"
              />
            </Button>
          ))}
        </div>
      )}

      <div className="relative h-full flex-1 overflow-hidden rounded-lg bg-bg-2">
        <HoverZoomImage image={images[active]} alt={alt} priority={active === 0} />
        <Button
          variant="dark"
          size="icon"
          onClick={() => setLightboxOpen(true)}
          className="absolute top-4 right-4"
          aria-label="Open full image view"
        >
          <ZoomIn className="h-4 w-4" />
        </Button>
      </div>

      {lightboxOpen && (
        <ImageLightbox
          images={images.map((img) => img.src)}
          activeIndex={active}
          alt={alt}
          onClose={() => setLightboxOpen(false)}
          onNavigate={setActive}
        />
      )}
    </div>
  );
}