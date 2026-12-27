import { useState, type KeyboardEvent } from "react";
import { SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ChatProductLink } from "@/components/chat/ChatProductLink";
import { CHAT_MESSAGE_MAX } from "@/constants/chat";
import { useChatLauncher } from "@/context/ChatLauncherContext";

interface ChatComposerProps {
  busy: boolean;
  onSend: (body: string, productId?: string) => Promise<boolean>;
  onTyping: (typing: boolean) => void;
}

/** Enter sends, Shift+Enter adds a line; text is kept if sending fails. */
export function ChatComposer({ busy, onSend, onTyping }: ChatComposerProps) {
  const [body, setBody] = useState("");
  const { product, setProduct } = useChatLauncher();
  const text = body.trim();
  const canSend = !busy && Boolean(text || product);

  async function submit() {
    if (!canSend) return;
    if (!(await onSend(text, product?.id))) return;
    setBody("");
    setProduct(null);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    // IME composition uses Enter to confirm a word, not to send.
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
    e.preventDefault();
    void submit();
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
      className="space-y-2 border-t border-border p-3"
    >
      <ChatProductLink disabled={busy} />
      <div className="flex items-end gap-2">
        <Textarea
          autoFocus
          rows={2}
          value={body}
          maxLength={CHAT_MESSAGE_MAX}
          placeholder="Type your message…"
          aria-label="Message"
          onChange={(e) => {
            setBody(e.target.value);
            onTyping(e.target.value.length > 0);
          }}
          onBlur={() => onTyping(false)}
          onKeyDown={handleKeyDown}
          className="min-h-0 resize-none px-3 py-2"
        />
        <Button type="submit" size="icon" aria-label="Send message" disabled={!canSend} className="shrink-0">
          <SendHorizontal className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
