import { Button } from "@/components/ui/button";
import type { ChatOption, ChatTopic } from "@/types/chat";

interface ChatQuickRepliesProps {
  options: ChatOption[];
  disabled: boolean;
  onChoose: (topic: ChatTopic) => void;
}

/** The bot's topic choices as tappable buttons. */
export function ChatQuickReplies({ options, disabled, onChoose }: ChatQuickRepliesProps) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a topic">
      {options.map((option) => (
        <Button
          key={option.value}
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={() => onChoose(option.value)}
          className="h-auto rounded-full px-3 py-1.5 text-sm normal-case"
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}
