import { ChatStockLinkCard } from "@/components/chat/ChatStockLinkCard";
import type { ChatStockLink } from "@/types/chat";

interface ChatStockLinksProps {
  links: ChatStockLink[];
}

/** Stock listings a staff member shared, as clickable product cards. */
export function ChatStockLinks({ links }: ChatStockLinksProps) {
  return (
    <ul className="w-full max-w-xs space-y-2">
      {links.map((link) => (
        <li key={`${link.product_id}-${link.url}`}>
          <ChatStockLinkCard link={link} />
        </li>
      ))}
    </ul>
  );
}
