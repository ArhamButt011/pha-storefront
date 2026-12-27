import { Button } from "@/components/ui/button";
import { ChatProductLink } from "@/components/chat/ChatProductLink";
import { useSeo } from "@/context/SeoContext";

interface ChatIntroProps {
  greeting: string;
  offlineMessage: string;
  online: boolean;
  busy: boolean;
  onStart: () => void;
}

const fillSite = (text: string, site: string) => text.replace(/\{site\}/g, site);

/** Shown before a thread exists, so idle visitors never create one. */
export function ChatIntro({ greeting, offlineMessage, online, busy, onStart }: ChatIntroProps) {
  const site = useSeo().site_name || "our store";

  return (
    <div className="flex flex-1 flex-col justify-end gap-4 p-4">
      <p className="max-w-xs rounded-lg rounded-bl-sm bg-bg-2 px-3 py-2 text-sm whitespace-pre-wrap text-fg">
        {fillSite(greeting, site)}
      </p>
      {!online && offlineMessage ? (
        <p className="text-sm text-fg-muted">{fillSite(offlineMessage, site)}</p>
      ) : null}
      <ChatProductLink disabled={busy} />
      <Button type="button" size="sm" autoFocus disabled={busy} onClick={onStart} className="w-full">
        {busy ? "Starting…" : "Start chat"}
      </Button>
    </div>
  );
}
