import type { ChatCloseReason } from "@/types/chat";

// localStorage key for the visitor's thread token, one per store.
export const CHAT_TOKEN_KEY = `pha-chat-token:${import.meta.env.VITE_TENANT_SLUG}`;

// ?chat=open opens the panel; offline-reply emails link there.
export const CHAT_OPEN_PARAM = "chat";
export const CHAT_OPEN_VALUE = "open";

export const CHAT_MESSAGE_MAX = 2000;
export const CHAT_TYPING_THROTTLE_MS = 2000;
// Staff "typing…" hides itself if the stop event never arrives.
export const CHAT_TYPING_CLEAR_MS = 5000;

export const CHAT_EVENT = {
  message: "chat:message",
  conversation: "chat:conversation",
  typing: "chat:typing",
} as const;

export const CHAT_CLOSED_NOTICE: Record<ChatCloseReason, string> = {
  inactive:
    "Your previous chat has been closed due to inactivity. Click below to start a new conversation.",
  manual: "This conversation has been closed. Click below to continue chatting with us.",
};

export const CHAT_REOPEN_LABEL = "Reopen Chat";
export const CHAT_REOPEN_BUSY_LABEL = "Reopening…";
