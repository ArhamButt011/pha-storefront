import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface EyebrowProps {
  children: ReactNode;
  // Centred eyebrows get a mirrored arrow on the right as well.
  align?: "left" | "center";
  className?: string;
}

function ArrowLine({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 40 10" aria-hidden className={cn("h-2.5 w-10 shrink-0 fill-current", flip && "-scale-x-100")}>
      <rect x="0" y="4" width="30" height="2" />
      <path d="M40 0 L28 5 L40 10 Z" />
    </svg>
  );
}

/** Small accent label with arrow rules, shown above section headings. */
export function Eyebrow({ children, align = "left", className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 text-lg font-semibold text-accent uppercase",
        align === "center" && "justify-center",
        className,
      )}
    >
      <ArrowLine />
      <span>{children}</span>
      {align === "center" && <ArrowLine flip />}
    </p>
  );
}
