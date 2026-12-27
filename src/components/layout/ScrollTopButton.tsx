import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/utils/cn";
import { Button } from "@/components/ui/button";

const SHOW_AFTER_PX = 200;
// Circumference of the r=20 progress ring.
const RING = 2 * Math.PI * 20;

interface ScrollTopButtonProps {
  // Sits above the chat bubble, which takes the bottom-right corner.
  raised?: boolean;
}

/** Round "back to top" button whose accent ring fills as the page scrolls. */
export function ScrollTopButton({ raised = false }: ScrollTopButtonProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setVisible(window.scrollY > SHOW_AFTER_PX);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Button
      variant="bare"
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "fixed z-40 flex h-12 w-12 items-center justify-center rounded-full bg-bg text-fg shadow-card transition-all duration-300 hover:text-accent",
        raised ? "right-7 bottom-24" : "right-6 bottom-6",
        visible ? "visible translate-y-0 opacity-100" : "invisible translate-y-4 opacity-0",
      )}
    >
      <svg viewBox="0 0 44 44" aria-hidden className="absolute inset-0 h-full w-full -rotate-90">
        <circle
          cx="22"
          cy="22"
          r="20"
          fill="none"
          strokeWidth="2"
          className="stroke-accent"
          strokeDasharray={RING}
          strokeDashoffset={RING * (1 - progress)}
        />
      </svg>
      <ArrowUp className="h-5 w-5" />
    </Button>
  );
}
