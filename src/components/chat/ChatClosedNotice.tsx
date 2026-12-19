import { Button } from "@/components/ui/button";
import { CHAT_CLOSED_NOTICE, CHAT_REOPEN_BUSY_LABEL, CHAT_REOPEN_LABEL } from "@/constants/chat";
import type { ChatCloseReason } from "@/types/chat";

interface ChatClosedNoticeProps {
  reason: ChatCloseReason | null;
  busy: boolean;
  onReopen: () => void;
}

/** Closed but still-valid thread: reopen keeps the history. */
export function ChatClosedNotice({ reason, busy, onReopen }: ChatClosedNoticeProps) {
  return (
    <div className="space-y-3 border-t border-border p-3 text-center">
      <p role="status" className="text-sm text-fg-muted">
        {CHAT_CLOSED_NOTICE[reason ?? "manual"]}
      </p>
      <Button type="button" size="sm" disabled={busy} onClick={onReopen} className="h-10 w-full text-sm">
        {busy ? CHAT_REOPEN_BUSY_LABEL : CHAT_REOPEN_LABEL}
      </Button>
    </div>
  );
}
