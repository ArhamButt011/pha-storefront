import type { ReactNode } from "react";
import { Eyebrow } from "@/components/common/Eyebrow";
import { cn } from "@/utils/cn";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  // "ink" for headings sitting on a dark band.
  tone?: "light" | "ink";
  // Right-aligned link or button, only used with left alignment.
  action?: ReactNode;
  className?: string;
}

/** Eyebrow, heavy display title and optional intro, used by every section. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  action,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-6", centered && "justify-center text-center", className)}>
      <div className={cn("max-w-2xl", centered && "mx-auto")}>
        <Eyebrow align={align}>{eyebrow}</Eyebrow>
        <h2 className={cn("mt-2 font-display text-4xl font-bold lg:text-section", tone === "ink" ? "text-ink-fg" : "text-fg")}>
          {title}
        </h2>
        {description && (
          <p className={cn("mt-8 leading-relaxed", tone === "ink" ? "text-ink-muted" : "text-fg-muted")}>{description}</p>
        )}
      </div>
      {action && !centered && <div className="shrink-0">{action}</div>}
    </div>
  );
}
