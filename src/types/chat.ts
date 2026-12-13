export type ChatTopic = "product" | "order" | "stock" | "general";
export type ChatStatus = "bot" | "open" | "pending" | "closed";
export type ChatBotStep = "topic" | "contact" | "details" | "handoff";
export type ChatSender = "visitor" | "staff" | "bot" | "system";

export type ChatPublicConfig =
  | { enabled: false }
  | {
      enabled: true;
      bot_name: string;
      // May contain "{site}", filled with the store name.
      greeting: string;
      offline_message: string;
      online: boolean;
    };

export interface ChatCustomer {
  name: string;
  email: string;
  phone: string;
}

export interface ChatConversation {
  _id: string;
  status: ChatStatus;
  bot_step: ChatBotStep;
  customer: ChatCustomer;
  unread_by_visitor: number;
}

export interface ChatOption {
  value: ChatTopic;
  label: string;
}

export interface ChatMessage {
  _id: string;
  conversation_id: string;
  sender: ChatSender;
  body: string;
  options: ChatOption[];
  prompt: "contact_form" | null;
  // Staff first name only.
  author_name: string | null;
  created_at: string;
}

export interface ChatThread {
  conversation: ChatConversation;
  messages: ChatMessage[];
}

export interface ChatStartResult extends ChatThread {
  token: string;
}

export type ChatContactPayload = ChatCustomer;

export interface ChatTypingEvent {
  conversation_id: string;
  sender: ChatSender;
  typing: boolean;
}
