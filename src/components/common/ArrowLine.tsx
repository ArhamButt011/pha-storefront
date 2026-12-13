import { cn } from "@/utils/cn";

/** Short arrow rule beside an eyebrow label. */
export function ArrowLine({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 40 10" aria-hidden className={cn("h-2.5 w-10 shrink-0 fill-current", flip && "-scale-x-100")}>
      <rect x="0" y="4" width="30" height="2" />
      <path d="M40 0 L28 5 L40 10 Z" />
    </svg>
  );
}
