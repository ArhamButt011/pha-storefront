import { useCallback, useEffect, useRef, useState } from "react";
import type { Socket } from "socket.io-client";
import { CHAT_EVENT, CHAT_TYPING_CLEAR_MS, CHAT_TYPING_THROTTLE_MS } from "@/constants/chat";
import type { BeResponse } from "@/lib/api/base";
import {
  chatSocketOrigin,
  getChatThread,
  markChatRead,
  reopenChat,
  sendChatContact,
  sendChatMessage,
  startChat,
} from "@/lib/api/chat";
import { ApiError } from "@/lib/api/client";
import { clearChatToken, loadChatToken, saveChatToken } from "@/lib/chatSession";
import type {
  ChatContactPayload,
  ChatConversation,
  ChatMessage,
  ChatThread,
  ChatTopic,
  ChatTypingEvent,
} from "@/types/chat";

const PAGE_URL_MAX = 500;

function appendMessage(prev: ChatThread | null, message: ChatMessage) {
  if (!prev || String(message.conversation_id) !== String(prev.conversation._id)) return prev;
  if (prev.messages.some((m) => m._id === message._id)) return prev;
  return { ...prev, messages: [...prev.messages, message] };
}

function patchConversation(prev: ChatThread | null, patch: Partial<ChatConversation> & { _id: string }) {
  if (!prev || String(patch._id) !== String(prev.conversation._id)) return prev;
  return { ...prev, conversation: { ...prev.conversation, ...patch } };
}

/** The visitor's thread: token in storage, REST for writes, socket for live. */
export function useChat() {
  const [token, setToken] = useState<string | null>(null);
  const [thread, setThread] = useState<ChatThread | null>(null);
  const [expired, setExpired] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [staffTyping, setStaffTyping] = useState(false);
  const socketRef = useRef<Socket | null>(null);
  // A just-started thread already came back with its messages.
  const freshToken = useRef<string | null>(null);
  const lastTypingAt = useRef(0);

  useEffect(() => {
    setToken(loadChatToken());
  }, []);

  const handleError = useCallback((err: unknown) => {
    if (err instanceof ApiError && err.status === 401) {
      clearChatToken();
      setToken(null);
      setExpired(true);
      return;
    }
    setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
  }, []);

  const refresh = useCallback(
    async (tok: string) => {
      try {
        const res = await getChatThread(tok);
        setThread(res.data);
      } catch (err) {
        handleError(err);
      }
    },
    [handleError],
  );

  useEffect(() => {
    if (!token || freshToken.current === token) return;
    void refresh(token);
  }, [token, refresh]);

  useEffect(() => {
    if (!token) return;
    let socket: Socket | null = null;
    let cancelled = false;
    let typingTimer: number | undefined;

    // Loaded on demand so visitors who never chat don't download it.
    void import("socket.io-client").then(({ io }) => {
      if (cancelled) return;
      socket = io(chatSocketOrigin(), { auth: { chatToken: token }, transports: ["websocket", "polling"] });
      socketRef.current = socket;
      socket.on(CHAT_EVENT.message, (message: ChatMessage) => {
        if (message.sender === "staff") setStaffTyping(false);
        setThread((prev) => appendMessage(prev, message));
      });
      socket.on(CHAT_EVENT.conversation, (patch: ChatConversation) => {
        setThread((prev) => patchConversation(prev, patch));
      });
      socket.on(CHAT_EVENT.typing, (event: ChatTypingEvent) => {
        if (event.sender !== "staff") return;
        window.clearTimeout(typingTimer);
        setStaffTyping(event.typing);
        if (event.typing) typingTimer = window.setTimeout(() => setStaffTyping(false), CHAT_TYPING_CLEAR_MS);
      });
      // Anything sent while disconnected only shows up via a refetch.
      socket.io.on("reconnect", () => void refresh(token));
    });

    return () => {
      cancelled = true;
      window.clearTimeout(typingTimer);
      socket?.disconnect();
      socketRef.current = null;
      setStaffTyping(false);
    };
  }, [token, refresh]);

  const start = useCallback(async () => {
    setBusy(true);
    setError(null);
    try {
      const res = await startChat(window.location.href.slice(0, PAGE_URL_MAX));
      const { token: next, conversation, messages } = res.data;
      saveChatToken(next);
      freshToken.current = next;
      setThread({ conversation, messages });
      setExpired(false);
      setToken(next);
    } catch (err) {
      handleError(err);
    } finally {
      setBusy(false);
    }
  }, [handleError]);

  const run = useCallback(
    async (call: (tok: string) => Promise<BeResponse<ChatThread>>) => {
      if (!token) return false;
      setBusy(true);
      setError(null);
      try {
        const res = await call(token);
        setThread(res.data);
        return true;
      } catch (err) {
        handleError(err);
        return false;
      } finally {
        setBusy(false);
      }
    },
    [token, handleError],
  );

  const notifyTyping = useCallback((typing: boolean) => {
    const socket = socketRef.current;
    if (!socket?.connected) return;
    if (typing) {
      const now = Date.now();
      if (now - lastTypingAt.current < CHAT_TYPING_THROTTLE_MS) return;
      lastTypingAt.current = now;
    } else {
      if (!lastTypingAt.current) return;
      lastTypingAt.current = 0;
    }
    socket.emit(CHAT_EVENT.typing, { typing });
  }, []);

  const send = useCallback(
    (body: string, productId?: string) => {
      notifyTyping(false);
      return run((tok) => sendChatMessage(tok, { body, ...(productId && { product_id: productId }) }));
    },
    [run, notifyTyping],
  );

  const chooseTopic = useCallback((topic: ChatTopic) => run((tok) => sendChatMessage(tok, { topic })), [run]);

  const sendContact = useCallback(
    (contact: ChatContactPayload) => run((tok) => sendChatContact(tok, contact)),
    [run],
  );

  const reopen = useCallback(() => run(reopenChat), [run]);

  const markRead = useCallback(async () => {
    if (!token) return;
    setThread((prev) => prev && { ...prev, conversation: { ...prev.conversation, unread_by_visitor: 0 } });
    try {
      await markChatRead(token);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) handleError(err);
    }
  }, [token, handleError]);

  return {
    hasToken: !!token,
    thread,
    expired,
    busy,
    error,
    staffTyping,
    start,
    send,
    chooseTopic,
    sendContact,
    reopen,
    markRead,
    notifyTyping,
  };
}
