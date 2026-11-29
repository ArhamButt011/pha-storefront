import { Link } from "react-router-dom";
import { Package } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { StarRatingInput } from "@/components/feedback/StarRatingInput";
import { FEEDBACK_COMMENT_MAX } from "@/constants/feedback";
import type { FeedbackItem } from "@/types/feedback";

interface FeedbackItemRowProps {
  item: FeedbackItem;
  rating: number | null;
  comment: string;
  onRate: (rating: number) => void;
  onComment: (comment: string) => void;
  disabled?: boolean;
}

/** One bought product: photo, name, stars, and a comment once rated. */
export function FeedbackItemRow({ item, rating, comment, onRate, onComment, disabled }: FeedbackItemRowProps) {
  const name = item.product_slug ? (
    <Link to={`/product/${item.product_slug}`} className="font-display text-lg leading-snug font-bold text-fg transition-colors hover:text-accent">
      {item.name}
    </Link>
  ) : (
    <span className="font-display text-lg leading-snug font-bold text-fg">{item.name}</span>
  );

  return (
    <div className="flex gap-4 rounded-lg bg-bg p-4 shadow-soft sm:gap-5 sm:p-6">
      {item.image ? (
        <img src={item.image} alt="" className="h-16 w-16 shrink-0 rounded-md border border-border object-cover sm:h-24 sm:w-24" />
      ) : (
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md bg-bg-2 text-fg-muted sm:h-24 sm:w-24">
          <Package className="h-7 w-7" />
        </span>
      )}
      <div className="min-w-0 flex-1 space-y-3">
        {name}
        <StarRatingInput value={rating} onChange={onRate} label={`Rate ${item.name}`} disabled={disabled} />
        {rating ? (
          <Textarea
            value={comment}
            onChange={(e) => onComment(e.target.value)}
            maxLength={FEEDBACK_COMMENT_MAX}
            placeholder="Anything to add? Fit, quality, delivery… (optional)"
            aria-label={`Comment on ${item.name}`}
            disabled={disabled}
            className="min-h-20"
          />
        ) : null}
      </div>
    </div>
  );
}
