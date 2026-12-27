import { cn } from "@/utils/cn";
import { Button } from "@/components/ui/button";

interface SliderDotsProps {
  count: number;
  active: number;
  onSelect: (index: number) => void;
  // "dark" for dots over light photos.
  tone?: "light" | "dark";
  // Fills the active pill over the autoplay interval.
  progress?: { durationMs: number; paused: boolean; runKey: string | number };
  className?: string;
}

/** Pill pager: short grey pills, a long accent pill for the active slide. */
export function SliderDots({ count, active, onSelect, tone = "light", progress, className }: SliderDotsProps) {
  const idle = tone === "dark" ? "bg-media-ink/25 hover:bg-media-ink/50" : "bg-on-media/35 hover:bg-on-media/60";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {Array.from({ length: count }, (_, i) => {
        const current = i === active;
        return (
          <Button
            variant="bare"
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={current}
            onClick={() => onSelect(i)}
            className={cn("h-2.5 overflow-hidden rounded-full transition-all duration-300", current ? "w-14" : "w-5", current && progress ? idle : current ? "bg-accent" : idle)}
          >
            {current && progress && (
              <span
                key={progress.runKey}
                className="block h-full origin-left animate-progress bg-accent"
                style={{ animationDuration: `${progress.durationMs}ms`, animationPlayState: progress.paused ? "paused" : "running" }}
              />
            )}
          </Button>
        );
      })}
    </div>
  );
}
