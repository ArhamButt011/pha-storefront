import { useState, type KeyboardEvent } from "react";
import { SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CHAT_MESSAGE_MAX } from "@/constants/chat";

interface ChatComposerProps {
  busy: boolean;
  onSend: (body: string) => Promise<boolean>;
  onTyping: (typing: boolean) => void;
}

/** Enter sends, Shift+Enter adds a line; text is kept if sending fails. */
export function ChatComposer({ busy, onSend, onTyping }: ChatComposerProps) {
  const [body, setBody] = useState("");
  const text = body.trim();

  async function submit() {
    if (!text || busy) return;
    if (await onSend(text)) setBody("");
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
      className="flex items-end gap-2 border-t border-border p-3"
    >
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
      <Button type="submit" size="icon" aria-label="Send message" disabled={busy || !text} className="shrink-0">
        <SendHorizontal className="h-4 w-4" />
      </Button>
    </form>
  );
}
