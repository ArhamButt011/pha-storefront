import type { ImgHTMLAttributes } from "react";
import type { ImageSource } from "@/types/image";

type NativeProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "alt" | "width" | "height">;

interface Props extends NativeProps {
  image: ImageSource;
  // Used when the image carries no alt of its own.
  fallbackAlt: string;
  sizes: string;
  // LCP image: loads eagerly at high priority instead of lazily.
  priority?: boolean;
}

/** <img> with srcset, intrinsic size and lazy loading from an ImageSource. */
export function ResponsiveImage({ image, fallbackAlt, sizes, priority = false, ...rest }: Props) {
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={image.srcSet ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={image.alt || fallbackAlt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      {...rest}
    />
  );
}
