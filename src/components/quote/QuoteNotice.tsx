import { CheckCircle2, Info } from "lucide-react";
import { QUOTE_NOTICE } from "@/constants/quote";
import type { QuoteStatus } from "@/types/quote";

const DONE: QuoteStatus[] = ["accepted", "converted", "offered"];

/** Where the quotation stands, once there is something to say. */
export function QuoteNotice({ status }: { status: QuoteStatus }) {
  const notice = QUOTE_NOTICE[status];
  if (!notice) return null;
  const done = DONE.includes(status);
  const Icon = done ? CheckCircle2 : Info;
  return (
    <div role="status" className="mb-8 flex items-start gap-4 rounded-lg bg-bg p-5 shadow-soft sm:p-6">
      <Icon className={done ? "mt-0.5 h-6 w-6 shrink-0 text-ok" : "mt-0.5 h-6 w-6 shrink-0 text-fg-muted"} />
      <div>
        <h2 className="font-display text-xl font-bold text-fg">{notice.title}</h2>
        <p className="mt-1 text-fg-muted">{notice.message}</p>
      </div>
    </div>
  );
}
