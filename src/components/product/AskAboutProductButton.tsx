import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useChatLauncher } from "@/context/ChatLauncherContext";
import type { ChatInquiryProduct } from "@/types/chat";

/** Opens the chat with this product linked; hidden while chat is off. */
export function AskAboutProductButton({ product }: { product: ChatInquiryProduct }) {
  const { available, askAbout } = useChatLauncher();
  if (!available) return null;
  return (
    <Button type="button" variant="outline" size="lg" className="mt-3 w-full" onClick={() => askAbout(product)}>
      <MessageCircle className="h-5 w-5" />
      Ask about this product
    </Button>
  );
}
