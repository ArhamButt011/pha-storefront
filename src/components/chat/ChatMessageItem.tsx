import { ChatStockLinks } from "@/components/chat/ChatStockLinks";
import type { ChatMessage } from "@/types/chat";
import { cn } from "@/utils/cn";

interface ChatMessageItemProps {
  message: ChatMessage;
  botName: string;
}

/** One line of the thread: visitor on the right, the store on the left. */
export function ChatMessageItem({ message, botName }: ChatMessageItemProps) {
  if (message.sender === "system") {
    return <p className="px-4 text-center text-xs text-fg-muted">{message.body}</p>;
  }

  const mine = message.sender === "visitor";
  const author = message.sender === "staff" ? message.author_name : message.sender === "bot" ? botName : null;

  return (
    <div className={cn("flex flex-col gap-1", mine ? "items-end" : "items-start")}>
      {author ? <span className="px-1 text-xs text-fg-muted">{author}</span> : null}
      <p
        className={cn(
          "max-w-xs rounded-lg px-3 py-2 text-sm break-words whitespace-pre-wrap",
          mine ? "rounded-br-sm bg-accent text-accent-fg" : "rounded-bl-sm bg-bg-2 text-fg",
        )}
      >
        {message.body}
      </p>
      {message.links?.length ? <ChatStockLinks links={message.links} /> : null}
    </div>
  );
}
