import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

interface ChatHeaderProps {
  titleId: string;
  botName: string;
  online: boolean;
  onClose: () => void;
}

/** Dark panel header: who is answering and when to expect a reply. */
export function ChatHeader({ titleId, botName, online, onClose }: ChatHeaderProps) {
  return (
    <div className="flex items-center gap-3 bg-ink px-4 py-3 text-ink-fg">
      <div className="min-w-0 flex-1">
        <h2 id={titleId} className="truncate font-display text-lg font-bold">
          {botName}
        </h2>
        <p className="flex items-center gap-1.5 text-xs text-ink-muted">
          <span aria-hidden className={cn("h-2 w-2 rounded-full", online ? "bg-ok" : "bg-ink-subtle")} />
          {online ? "We're online" : "We'll reply by email"}
        </p>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Close chat"
        onClick={onClose}
        className="text-ink-fg hover:bg-ink-3"
      >
        <X className="h-5 w-5" />
      </Button>
    </div>
  );
}
