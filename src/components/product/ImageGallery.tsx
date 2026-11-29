import { useState } from "react";
import { ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";
import { HoverZoomImage } from "./HoverZoomImage";
import { ImageLightbox } from "./ImageLightbox";

export function ImageGallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div className="flex h-104 gap-4 sm:h-120 lg:h-136">
      {images.length > 1 && (
        <div className="scrollbar-on-hover flex h-full w-20 shrink-0 flex-col gap-3 overflow-y-auto pr-1">
          {images.map((img, i) => (
            <button
              key={img}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "aspect-square shrink-0 overflow-hidden rounded-md border-2 bg-bg-2 transition-colors",
                i === active ? "border-accent" : "border-transparent hover:border-fg-muted/40",
              )}
            >
              <img src={img} alt={`${alt}, photo ${i + 1}`} className="h-full w-full object-contain" loading="lazy" />
            </button>
          ))}
        </div>
      )}

      <div className="relative h-full flex-1 overflow-hidden rounded-lg bg-bg-2">
        <HoverZoomImage src={images[active]} alt={alt} />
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
          images={images}
          activeIndex={active}
          alt={alt}
          onClose={() => setLightboxOpen(false)}
          onNavigate={setActive}
        />
      )}
    </div>
  );
}