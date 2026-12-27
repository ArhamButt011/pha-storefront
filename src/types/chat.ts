export type ChatTopic = "product" | "order" | "stock" | "general";
export type ChatStatus = "bot" | "open" | "pending" | "closed";
export type ChatBotStep = "topic" | "contact" | "details" | "handoff";
export type ChatSender = "visitor" | "staff" | "bot" | "system";
export type ChatCloseReason = "manual" | "inactive";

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
  close_reason: ChatCloseReason | null;
  bot_step: ChatBotStep;
  customer: ChatCustomer;
  unread_by_visitor: number;
}

export interface ChatOption {
  value: ChatTopic;
  label: string;
}

// A product the shopper links to their message.
export interface ChatInquiryProduct {
  id: string;
  title: string;
  image: string | null;
}

export type ChatMessagePayload = { body?: string; product_id?: string } | { topic: ChatTopic };

// A stock listing linked to a message; url is the absolute storefront URL.
export interface ChatStockLink {
  product_id: string;
  title: string;
  subtitle: string | null;
  url: string;
  image_url: string | null;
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
  links?: ChatStockLink[];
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
