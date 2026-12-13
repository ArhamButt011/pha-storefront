import type { ReactNode } from "react";
import { ArrowLine } from "@/components/common/ArrowLine";
import { cn } from "@/utils/cn";

interface EyebrowProps {
  children: ReactNode;
  // Centred eyebrows get a mirrored arrow on the right as well.
  align?: "left" | "center";
  className?: string;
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
