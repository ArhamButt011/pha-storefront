import type { ApiAttachment } from "@/types/apiProduct";
import type { ImageSource } from "@/types/image";

export function attachmentToImageSource(a: ApiAttachment): ImageSource {
  return {
    src: a.url,
    srcSet: a.srcset || undefined,
    width: a.width ?? undefined,
    height: a.height ?? undefined,
    alt: a.alt || undefined,
  };
}

/** Narrowest WebP variant for tiny thumbnails, else the original. */
export function attachmentThumbUrl(a: ApiAttachment): string {
  const smallest = [...(a.variants ?? [])].sort((x, y) => x.width - y.width)[0];
  return smallest?.url ?? a.url;
}
