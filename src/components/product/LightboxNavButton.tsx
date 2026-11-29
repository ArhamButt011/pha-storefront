import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

interface Props {
  direction: "prev" | "next";
  onClick: () => void;
}

export function LightboxNavButton({ direction, onClick }: Props) {
  const isPrev = direction === "prev";
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onClick}
      className={cn(
        "absolute top-1/2 z-10 h-12 w-12 -translate-y-1/2 text-on-media/60 hover:bg-on-media/10 hover:text-on-media",
        isPrev ? "left-2 sm:left-6" : "right-2 sm:right-6",
      )}
      aria-label={isPrev ? "Previous image" : "Next image"}
    >
      {isPrev ? <ChevronLeft className="h-8 w-8" /> : <ChevronRight className="h-8 w-8" />}
    </Button>
  );
}