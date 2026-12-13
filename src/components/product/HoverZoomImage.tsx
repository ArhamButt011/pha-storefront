import { ResponsiveImage } from "@/components/ui/responsive-image";
import { useImageZoom } from "@/hooks/useImageZoom";
import type { ImageSource } from "@/types/image";

interface Props {
  image: ImageSource;
  alt: string;
  priority?: boolean;
}

// Half the site width on desktop; zooming asks for the widest variant.
const SIZES = "(min-width: 768px) 640px, 100vw";
const ZOOMED_SIZES = "1600px";

/** Main product image: zooms on hover and pans toward the cursor. */
export function HoverZoomImage({ image, alt, priority = false }: Props) {
  const { isZoomed, enter, leave, handleMouseMove, style } = useImageZoom();

  return (
    <div
      className="h-full w-full cursor-zoom-in overflow-hidden"
      onMouseEnter={enter}
      onMouseLeave={leave}
      onMouseMove={handleMouseMove}
    >
      <ResponsiveImage
        image={image}
        fallbackAlt={alt}
        sizes={isZoomed ? ZOOMED_SIZES : SIZES}
        priority={priority}
        style={style}
        className={`h-full w-full object-contain transition-transform duration-150 ${
          isZoomed ? "cursor-zoom-out" : ""
        }`}
      />
    </div>
  );
}
