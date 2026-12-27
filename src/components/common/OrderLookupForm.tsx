import { useState } from "react";
import { TextField } from "@/components/common/TextField";
import { Button } from "@/components/ui/button";
import { useSubmit } from "@/hooks/useSubmit";

interface OrderLookupFormProps {
  title: string;
  submitLabel: string;
  initialOrderNumber?: string;
  // Throws with a message to show when the order can't be found.
  onLookup: (lookup: { order_number: string; email: string }) => Promise<void>;
}

/** Asks for an order's number and the email it was placed with. */
export function OrderLookupForm({ title, submitLabel, initialOrderNumber = "", onLookup }: OrderLookupFormProps) {
  const [orderNumber, setOrderNumber] = useState(initialOrderNumber);
  const [email, setEmail] = useState("");
  const { busy, error, submit } = useSubmit();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void submit(() => onLookup({ order_number: orderNumber.trim(), email: email.trim() }));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-fg">{title}</h2>
        <p className="mt-1 text-fg-muted">Both are in your order confirmation email.</p>
      </div>
      <TextField label="Order number" value={orderNumber} onChange={setOrderNumber} required />
      <TextField label="Email used for the order" type="email" autoComplete="email" value={email} onChange={setEmail} required />
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
      <Button type="submit" className="w-full sm:w-auto" disabled={busy}>
        {busy ? "Looking…" : submitLabel}
      </Button>
    </form>
  );
}
