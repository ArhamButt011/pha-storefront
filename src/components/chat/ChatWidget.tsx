import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ChatLauncher } from "@/components/chat/ChatLauncher";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { CHAT_OPEN_PARAM, CHAT_OPEN_VALUE } from "@/constants/chat";
import { useChat } from "@/hooks/useChat";
import type { ChatPublicConfig } from "@/types/chat";

interface ChatWidgetProps {
  config: Extract<ChatPublicConfig, { enabled: true }>;
}

/** Floating live-chat bubble and panel; mounted only once chat is enabled. */
export function ChatWidget({ config }: ChatWidgetProps) {
  const chat = useChat();
  const [searchParams] = useSearchParams();
  const [open, setOpen] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(false);
  const unread = (chat.thread?.conversation.unread_by_visitor ?? 0) > 0;
  const { markRead } = chat;

  useEffect(() => {
    if (searchParams.get(CHAT_OPEN_PARAM) === CHAT_OPEN_VALUE) setOpen(true);
  }, [searchParams]);

  useEffect(() => {
    if (open && unread) void markRead();
  }, [open, unread, markRead]);

  // After render: on phones the launcher is hidden while the panel is open.
  useEffect(() => {
    if (open || !returnFocus.current) return;
    returnFocus.current = false;
    launcherRef.current?.focus();
  }, [open]);

  const close = useCallback(() => {
    returnFocus.current = true;
    setOpen(false);
  }, []);

  return (
    <>
      <ChatLauncher ref={launcherRef} open={open} unread={unread} onToggle={() => (open ? close() : setOpen(true))} />
      {open ? <ChatPanel config={config} chat={chat} onClose={close} /> : null}
    </>
  );
}
