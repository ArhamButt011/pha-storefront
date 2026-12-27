import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { FormLabel } from "@/components/ui/form-label";
import { Input } from "@/components/ui/input";
import { useSubmit } from "@/hooks/useSubmit";
import { submitStockAlert } from "@/lib/api/customerRequests";

/** Leaves an email to be told when a sold-out product returns. */
export function StockAlertForm({ productId }: { productId: string }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const { busy, error, submit } = useSubmit();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void submit(async () => {
      await submitStockAlert({ product_id: productId, email: email.trim() });
      setSent(true);
    });
  }

  if (sent) {
    return (
      <p role="status" className="mt-4 rounded-lg bg-bg-2 p-5 text-fg">
        Thanks. We'll email {email.trim()} when this part is back in stock.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 rounded-lg bg-bg-2 p-5">
      <FormLabel htmlFor={id}>Email me when it's back in stock</FormLabel>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <Input
          id={id}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Button type="submit" size="sm" className="shrink-0" disabled={busy}>
          {busy ? "Saving…" : "Notify me"}
        </Button>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-danger">
          {error}
        </p>
      )}
    </form>
  );
}
