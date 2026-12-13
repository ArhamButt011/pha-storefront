import { Button } from "@/components/ui/button";

interface ChatRestartProps {
  expired: boolean;
  busy: boolean;
  onStart: () => void;
}

/** Footer once a thread is closed or its token has lapsed. */
export function ChatRestart({ expired, busy, onStart }: ChatRestartProps) {
  return (
    <div className="space-y-3 border-t border-border p-3 text-center">
      <p className="text-sm text-fg-muted">
        {expired ? "Your chat session has ended." : "This conversation has been closed."}
      </p>
      <Button type="button" size="sm" disabled={busy} onClick={onStart} className="h-10 w-full text-sm">
        {busy ? "Starting…" : "Start a new chat"}
      </Button>
    </div>
  );
}
