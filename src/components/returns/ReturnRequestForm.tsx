import { useId, useState } from "react";
import { ReturnItemRow } from "@/components/returns/ReturnItemRow";
import { Button } from "@/components/ui/button";
import { FormLabel } from "@/components/ui/form-label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { REQUEST_LIMITS, RETURN_REASON_OPTIONS, RETURN_TYPE_OPTIONS } from "@/constants/customerRequests";
import { useSubmit } from "@/hooks/useSubmit";
import { submitReturnRequest } from "@/lib/api/customerRequests";
import type { ReturnableOrder, ReturnReason, ReturnType } from "@/types/customerRequest";
import { formatDate } from "@/utils/format";

interface ReturnRequestFormProps {
  order: ReturnableOrder;
  email: string;
  onBack: () => void;
  onSent: () => void;
}

/** Picks what's going back from the found order, and why. */
export function ReturnRequestForm({ order, email, onBack, onSent }: ReturnRequestFormProps) {
  const id = useId();
  const onlyItem = order.items.length === 1 ? order.items[0] : null;
  const [quantities, setQuantities] = useState<Record<string, number>>(onlyItem ? { [onlyItem.order_item_id]: onlyItem.quantity } : {});
  const [type, setType] = useState<ReturnType>("return");
  const [reason, setReason] = useState<ReturnReason | "">("");
  const [message, setMessage] = useState("");
  const { busy, error, setError, submit } = useSubmit();

  const items = order.items
    .map((item) => ({ order_item_id: item.order_item_id, quantity: quantities[item.order_item_id] ?? 0 }))
    .filter((item) => item.quantity > 0);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!items.length) return setError("Tick at least one item.");
    if (!reason) return setError("Choose a reason.");
    void submit(async () => {
      await submitReturnRequest({ order_number: order.order_number, email, type, reason, message: message.trim() || undefined, items });
      onSent();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-fg">Order {order.order_number}</h2>
          <p className="mt-1 text-fg-muted">Placed {formatDate(order.ordered_at)}. Tick what you'd like to send back.</p>
        </div>
        <Button type="button" variant="ghost" size="sm" onClick={onBack} className="h-auto px-0 text-sm hover:bg-transparent hover:text-accent">
          Change order
        </Button>
      </div>
      <ul className="divide-y divide-border border-y border-border">
        {order.items.map((item) => (
          <ReturnItemRow
            key={item.order_item_id}
            item={item}
            quantity={quantities[item.order_item_id] ?? 0}
            onChange={(quantity) => {
              setQuantities((current) => ({ ...current, [item.order_item_id]: quantity }));
              setError(null);
            }}
          />
        ))}
      </ul>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <FormLabel htmlFor={`${id}-type`}>What would you like to do?</FormLabel>
          <Select inputId={`${id}-type`} value={type} onValueChange={(value) => setType(value as ReturnType)} options={RETURN_TYPE_OPTIONS} isSearchable={false} />
        </div>
        <div className="space-y-2">
          <FormLabel htmlFor={`${id}-reason`} required>
            Reason
          </FormLabel>
          <Select
            inputId={`${id}-reason`}
            value={reason}
            onValueChange={(value) => {
              setReason(value as ReturnReason);
              setError(null);
            }}
            options={RETURN_REASON_OPTIONS}
            placeholder="Choose a reason"
            isSearchable={false}
          />
        </div>
      </div>
      <div className="space-y-2">
        <FormLabel htmlFor={`${id}-message`}>Details</FormLabel>
        <Textarea id={`${id}-message`} value={message} onChange={(e) => setMessage(e.target.value)} maxLength={REQUEST_LIMITS.message} rows={4} />
      </div>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
      <Button type="submit" className="w-full sm:w-auto" disabled={busy}>
        {busy ? "Sending…" : "Send request"}
      </Button>
    </form>
  );
}
