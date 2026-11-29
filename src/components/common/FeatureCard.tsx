import type { LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}

/** Ink card with a slanted accent icon block, the "service" card. */
export function FeatureCard({ icon: Icon, title, description, className }: FeatureCardProps) {
  return (
    <div className={cn("group relative flex min-h-41 overflow-hidden rounded-lg bg-ink-2 text-ink-fg", className)}>
      <span className="slant-panel flex w-24 shrink-0 items-start justify-center bg-accent pt-7 text-accent-fg">
        <Icon className="h-11 w-11 transition-transform duration-500 group-hover:rotate-y-180" strokeWidth={1.5} />
      </span>
      <div className="flex flex-col justify-center py-6 pr-6 pl-7">
        <h3 className="font-display text-2xl font-bold">{title}</h3>
        <p className="mt-3 leading-relaxed text-ink-muted">{description}</p>
      </div>
    </div>
  );
}
