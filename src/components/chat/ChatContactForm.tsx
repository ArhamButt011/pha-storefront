import { useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ChatContactPayload } from "@/types/chat";

interface ChatContactFormProps {
  initial: ChatContactPayload;
  disabled: boolean;
  onSubmit: (contact: ChatContactPayload) => void;
}

const EMPTY: ChatContactPayload = { name: "", email: "", phone: "" };

/** Inline name/email/phone ask; Skip sends all blanks, as the API expects. */
export function ChatContactForm({ initial, disabled, onSubmit }: ChatContactFormProps) {
  const [contact, setContact] = useState<ChatContactPayload>(initial);

  const field = (key: keyof ChatContactPayload) => ({
    value: contact[key],
    onChange: (e: ChangeEvent<HTMLInputElement>) => setContact((c) => ({ ...c, [key]: e.target.value })),
    disabled,
    className: "py-2",
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit({ name: contact.name.trim(), email: contact.email.trim(), phone: contact.phone.trim() });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2 rounded-lg border border-border p-3">
      <Input {...field("name")} placeholder="Name" aria-label="Name" autoComplete="name" maxLength={100} />
      <Input {...field("email")} type="email" placeholder="Email" aria-label="Email" autoComplete="email" />
      <Input {...field("phone")} type="tel" placeholder="Phone" aria-label="Phone" autoComplete="tel" maxLength={30} />
      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={disabled} className="h-10 flex-1 px-4 text-sm">
          Send
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={disabled}
          onClick={() => onSubmit(EMPTY)}
          className="h-10 px-4 text-sm text-fg-muted"
        >
          Skip
        </Button>
      </div>
    </form>
  );
}
