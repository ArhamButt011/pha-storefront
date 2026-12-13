import { CHAT_TOKEN_KEY } from "@/constants/chat";

// Storage can throw (private mode, blocked site data); chat then lasts a page.
export function loadChatToken() {
  try {
    return window.localStorage.getItem(CHAT_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function saveChatToken(token: string) {
  try {
    window.localStorage.setItem(CHAT_TOKEN_KEY, token);
  } catch {
    // Kept in memory for this page only.
  }
}

export function clearChatToken() {
  try {
    window.localStorage.removeItem(CHAT_TOKEN_KEY);
  } catch {
    // Nothing stored to clear.
  }
}
