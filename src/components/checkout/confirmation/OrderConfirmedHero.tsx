import { ShieldCheck, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

export function OrderConfirmedHero({ orderReference }: { orderReference: string }) {
  const { copied, copy } = useCopyToClipboard();

  return (
    <div>
      <p className="mb-3 flex items-center gap-2 font-display text-base font-semibold uppercase tracking-wide text-accent">
        <ShieldCheck className="h-4 w-4" />
        Payment Received
      </p>

      <h2 className="font-display text-4xl leading-tight font-bold text-fg sm:text-5xl">Thank you for your order</h2>
      <p className="mt-4 max-w-xl leading-relaxed text-fg-muted">
        We're preparing your order at our Melbourne warehouse and will email you when it ships.
      </p>

      <div className="mt-6 inline-flex items-center gap-4 rounded-lg bg-ink py-3 pr-3 pl-5 text-ink-fg">
        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-wide text-ink-muted">Order Reference</p>
          <p className="font-display text-xl font-bold text-accent">#{orderReference}</p>
        </div>
        <Button
          type="button"
          variant="dark"
          size="icon"
          onClick={() => copy(orderReference)}
          className="bg-ink-3"
          aria-label="Copy order reference"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </Button>
      </div>
    </div>
  );
}
