// Phone-size copies (-960w.webp) of the self-hosted full-width backdrops.

const HAS_SMALL_COPY = /^\/images\/(banners\/[\w-]+|home\/car-workshop-hero)\.webp$/;

// Dimmed behind text, so phones can take half the pixels without it showing.
export const BACKDROP_SIZES = "(min-width: 768px) 100vw, 50vw";

/** srcset for a backdrop, or undefined when only one size exists. */
export function backdropSrcSet(src: string): string | undefined {
  return HAS_SMALL_COPY.test(src) ? `${src.replace(/\.webp$/, "-960w.webp")} 960w, ${src} 1920w` : undefined;
}
