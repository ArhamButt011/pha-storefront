import { Button } from "@/components/ui/button";

interface ChatRestartProps {
  busy: boolean;
  onStart: () => void;
}

/** Footer once the thread token has lapsed and the thread is unreachable. */
export function ChatRestart({ busy, onStart }: ChatRestartProps) {
  return (
    <div className="space-y-3 border-t border-border p-3 text-center">
      <p className="text-sm text-fg-muted">Your chat session has ended.</p>
      <Button type="button" size="sm" disabled={busy} onClick={onStart} className="h-10 w-full text-sm">
        {busy ? "Starting…" : "Start a new chat"}
      </Button>
    </div>
  );
}
