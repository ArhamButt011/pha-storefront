import { apiClient } from "./client";
import type { BeResponse } from "./base";
import type {
  ChatContactPayload,
  ChatPublicConfig,
  ChatStartResult,
  ChatThread,
  ChatTopic,
} from "@/types/chat";

const ME = "/chat/public/conversations/me";

const auth = (token: string) => ({ headers: { "X-Chat-Token": token } });

/** Socket.IO listens on the API host, not under /api/v1. */
export function chatSocketOrigin() {
  return new URL(apiClient.defaults.baseURL ?? "").origin;
}

export const getChatConfig = async () => {
  const { data } = await apiClient.get<BeResponse<ChatPublicConfig>>("/chat/public/config");
  return data;
};

export const startChat = async (pageUrl: string) => {
  const { data } = await apiClient.post<BeResponse<ChatStartResult>>("/chat/public/conversations", {
    page_url: pageUrl,
  });
  return data;
};

export const getChatThread = async (token: string) => {
  const { data } = await apiClient.get<BeResponse<ChatThread>>(ME, auth(token));
  return data;
};

export const sendChatMessage = async (token: string, payload: { body: string } | { topic: ChatTopic }) => {
  const { data } = await apiClient.post<BeResponse<ChatThread>>(`${ME}/messages`, payload, auth(token));
  return data;
};

export const sendChatContact = async (token: string, payload: ChatContactPayload) => {
  const { data } = await apiClient.post<BeResponse<ChatThread>>(`${ME}/contact`, payload, auth(token));
  return data;
};

export const reopenChat = async (token: string) => {
  const { data } = await apiClient.post<BeResponse<ChatThread>>(`${ME}/reopen`, {}, auth(token));
  return data;
};

export const markChatRead = async (token: string) => {
  const { data } = await apiClient.post<BeResponse<unknown>>(`${ME}/read`, {}, auth(token));
  return data;
};
