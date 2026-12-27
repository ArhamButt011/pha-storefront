import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { ChatInquiryProduct } from "@/types/chat";

interface ChatLauncherContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  // False until the widget mounts, i.e. while the store has chat off.
  available: boolean;
  setAvailable: (available: boolean) => void;
  // Linked to the shopper's next message.
  product: ChatInquiryProduct | null;
  setProduct: (product: ChatInquiryProduct | null) => void;
  askAbout: (product: ChatInquiryProduct) => void;
}

const ChatLauncherContext = createContext<ChatLauncherContextValue | null>(null);

/** Lets any page open the chat, with a product already linked. */
export function ChatLauncherProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [available, setAvailable] = useState(false);
  const [product, setProduct] = useState<ChatInquiryProduct | null>(null);
  const value = useMemo(
    () => ({
      open,
      setOpen,
      available,
      setAvailable,
      product,
      setProduct,
      askAbout: (next: ChatInquiryProduct) => {
        setProduct(next);
        setOpen(true);
      },
    }),
    [open, available, product],
  );
  return <ChatLauncherContext.Provider value={value}>{children}</ChatLauncherContext.Provider>;
}

export function useChatLauncher() {
  const ctx = useContext(ChatLauncherContext);
  if (!ctx) throw new Error("useChatLauncher must be used within a ChatLauncherProvider");
  return ctx;
}
