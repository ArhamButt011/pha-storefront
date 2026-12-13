import { forwardRef } from "react";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

interface ChatLauncherProps {
  open: boolean;
  unread: boolean;
  onToggle: () => void;
}

/** Round floating button that opens and closes the chat panel. */
export const ChatLauncher = forwardRef<HTMLButtonElement, ChatLauncherProps>(function ChatLauncher(
  { open, unread, onToggle },
  ref,
) {
  return (
    <Button
      ref={ref}
      type="button"
      size="icon"
      aria-label={open ? "Close chat" : unread ? "Open chat, new messages" : "Open chat"}
      aria-expanded={open}
      onClick={onToggle}
      className={cn("fixed right-6 bottom-6 z-40 h-14 w-14 overflow-visible shadow-card", open && "max-sm:hidden")}
    >
      {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      {unread && !open ? (
        <span aria-hidden className="absolute top-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-bg bg-danger" />
      ) : null}
    </Button>
  );
});
