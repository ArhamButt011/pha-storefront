import { useId, type KeyboardEvent } from "react";
import { ChatClosedNotice } from "@/components/chat/ChatClosedNotice";
import { ChatComposer } from "@/components/chat/ChatComposer";
import { ChatHeader } from "@/components/chat/ChatHeader";
import { ChatIntro } from "@/components/chat/ChatIntro";
import { ChatMessageList } from "@/components/chat/ChatMessageList";
import { ChatRestart } from "@/components/chat/ChatRestart";
import type { useChat } from "@/hooks/useChat";
import type { ChatPublicConfig } from "@/types/chat";

interface ChatPanelProps {
  config: Extract<ChatPublicConfig, { enabled: true }>;
  chat: ReturnType<typeof useChat>;
  onClose: () => void;
}

/** The open chat window: intro before a thread, then the live thread. */
export function ChatPanel({ config, chat, onClose }: ChatPanelProps) {
  const titleId = useId();
  const { thread, expired, busy, error } = chat;
  // A closed thread with a valid token can be reopened; sending also reopens.
  const closed = !expired && thread?.conversation.status === "closed";

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "Escape") return;
    e.stopPropagation();
    onClose();
  }

  let body;
  if (thread) {
    body = (
      <ChatMessageList
        thread={thread}
        botName={config.bot_name}
        staffTyping={chat.staffTyping}
        busy={busy || expired || closed}
        onChooseTopic={chat.chooseTopic}
        onSubmitContact={chat.sendContact}
      />
    );
  } else if (chat.hasToken) {
    body = <p className="flex-1 p-4 text-center text-sm text-fg-muted">Loading your chat…</p>;
  } else if (!expired) {
    body = (
      <ChatIntro
        greeting={config.greeting}
        offlineMessage={config.offline_message}
        online={config.online}
        busy={busy}
        onStart={chat.start}
      />
    );
  } else {
    body = <div className="flex-1" />;
  }

  return (
    <div
      role="dialog"
      aria-labelledby={titleId}
      onKeyDown={handleKeyDown}
      className="fixed inset-x-0 bottom-0 z-50 flex h-4/5 flex-col overflow-hidden rounded-t-xl border border-border bg-bg shadow-card sm:inset-x-auto sm:right-6 sm:bottom-24 sm:h-144 sm:max-h-3/4 sm:w-96 sm:rounded-xl"
    >
      <ChatHeader titleId={titleId} botName={config.bot_name} online={config.online} onClose={onClose} />
      {body}
      {error ? (
        <p role="alert" className="px-4 pt-2 text-sm text-danger">
          {error}
        </p>
      ) : null}
      {expired ? <ChatRestart busy={busy} onStart={chat.start} /> : null}
      {closed && thread ? (
        <ChatClosedNotice reason={thread.conversation.close_reason} busy={busy} onReopen={chat.reopen} />
      ) : null}
      {thread && !expired ? <ChatComposer busy={busy} onSend={chat.send} onTyping={chat.notifyTyping} /> : null}
    </div>
  );
}
