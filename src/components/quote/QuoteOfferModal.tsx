import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FormLabel } from "@/components/ui/form-label";
import { Input } from "@/components/ui/input";
import { Modal, ModalContent, ModalDescription, ModalHeader, ModalTitle } from "@/components/ui/modal";
import { Textarea } from "@/components/ui/textarea";
import { QUOTE_MESSAGE_MAX } from "@/constants/quote";
import { formatCents, offerProblem } from "@/utils/quote";

interface QuoteOfferModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // Cents, for the parts still wanted.
  shipping: number;
  total: number;
  sending: boolean;
  error: string | null;
  onSend: (offerCents: number, message: string) => void;
}

/** Lets the customer name one total price for the parts they kept. */
export function QuoteOfferModal({ open, onOpenChange, shipping, total, sending, error, onSend }: QuoteOfferModalProps) {
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [problem, setProblem] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cents = Math.round(Number(amount) * 100);
    const found = offerProblem(cents, { shipping, total });
    setProblem(found);
    if (!found) onSend(cents, message.trim());
  }

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>Make an offer</ModalTitle>
          <ModalDescription>
            The parts you've kept come to {formatCents(total)}
            {shipping > 0 && " with shipping"}. Tell us what you'd like to pay for them in total.
          </ModalDescription>
        </ModalHeader>
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="space-y-2">
            <FormLabel htmlFor="quote-offer">Your total (A$)</FormLabel>
            <Input
              id="quote-offer"
              type="number"
              inputMode="decimal"
              min={0}
              step="0.01"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setProblem(null);
              }}
              aria-invalid={Boolean(problem)}
              autoFocus
            />
          </div>
          <div className="space-y-2">
            <FormLabel htmlFor="quote-message">Message (optional)</FormLabel>
            <Textarea id="quote-message" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={QUOTE_MESSAGE_MAX} className="min-h-24" />
          </div>
          {(problem ?? error) && (
            <p role="alert" className="text-sm text-danger">
              {problem ?? error}
            </p>
          )}
          <Button type="submit" className="w-full" disabled={sending}>
            {sending ? "Sending…" : "Send offer"}
          </Button>
        </form>
      </ModalContent>
    </Modal>
  );
}
