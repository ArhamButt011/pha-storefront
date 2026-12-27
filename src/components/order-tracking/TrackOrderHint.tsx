import { Link } from "react-router-dom";
import { TRACK_ORDER_PARAM, TRACK_ORDER_PATH } from "@/constants/orderTracking";
import { isLikeOrderNumber } from "@/utils/orderNumber";

/** For someone who typed their order number into the parts search. */
export function TrackOrderHint({ search, onNavigate }: { search: string; onNavigate?: () => void }) {
  if (!isLikeOrderNumber(search)) return null;
  const query = new URLSearchParams({ [TRACK_ORDER_PARAM]: search.trim() });
  return (
    <p className="text-sm text-fg-muted">
      Is that an order number?{" "}
      <Link to={`${TRACK_ORDER_PATH}?${query}`} onClick={onNavigate} className="font-semibold text-fg underline underline-offset-2 hover:text-accent">
        Track your order
      </Link>
    </p>
  );
}
