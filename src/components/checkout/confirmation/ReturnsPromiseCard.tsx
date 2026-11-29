import { RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";

export function ReturnsPromiseCard({ img }: { img: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-bg">
      <div className="relative h-44">
        <img src={img} alt="Parts packed in our Melbourne warehouse" className="h-full w-full object-cover" loading="lazy" />
        <span className="absolute -bottom-6 left-6 flex h-12 w-12 items-center justify-center rounded-md border-2 border-bg bg-accent text-accent-fg">
          <RotateCcw className="h-6 w-6" />
        </span>
      </div>
      <div className="p-6 pt-9">
        <h3 className="font-display text-xl font-bold text-fg">30-Day Returns</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
          Unused parts in their original packaging can be returned within 30 days.{" "}
          <Link to="/returns-policy" className="font-semibold text-fg underline underline-offset-2 hover:text-accent">
            Returns policy
          </Link>
        </p>
      </div>
    </div>
  );
}
