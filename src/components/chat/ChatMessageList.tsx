import { useEffect, useRef } from "react";
import { ChatContactForm } from "@/components/chat/ChatContactForm";
import { ChatMessageItem } from "@/components/chat/ChatMessageItem";
import { ChatQuickReplies } from "@/components/chat/ChatQuickReplies";
import type { ChatContactPayload, ChatThread, ChatTopic } from "@/types/chat";

interface ChatMessageListProps {
  thread: ChatThread;
  botName: string;
  staffTyping: boolean;
  busy: boolean;
  onChooseTopic: (topic: ChatTopic) => void;
  onSubmitContact: (contact: ChatContactPayload) => void;
}

/** Scrolling thread, plus the bot's live step (topic buttons, contact form). */
export function ChatMessageList({
  thread,
  botName,
  staffTyping,
  busy,
  onChooseTopic,
  onSubmitContact,
}: ChatMessageListProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { conversation, messages } = thread;
  const last = messages[messages.length - 1];
  const showOptions = conversation.bot_step === "topic" && !!last?.options.length;
  const contactPromptId =
    conversation.bot_step === "contact"
      ? [...messages].reverse().find((m) => m.prompt === "contact_form")?._id
      : undefined;

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages.length, staffTyping, showOptions, contactPromptId]);

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto overscroll-contain p-4">
      <div role="log" aria-live="polite" aria-label="Chat messages" className="space-y-3">
        {messages.map((message) => (
          <div key={message._id} className="space-y-2">
            <ChatMessageItem message={message} botName={botName} />
            {message._id === contactPromptId ? (
              <ChatContactForm initial={conversation.customer} disabled={busy} onSubmit={onSubmitContact} />
            ) : null}
          </div>
        ))}
        {showOptions && last ? (
          <ChatQuickReplies options={last.options} disabled={busy} onChoose={onChooseTopic} />
        ) : null}
        {staffTyping ? <p className="text-xs text-fg-muted italic">Typing…</p> : null}
      </div>
    </div>
  );
}
