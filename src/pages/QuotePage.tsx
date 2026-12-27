import { useState } from "react";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import type { Route } from "./+types/QuotePage";
import { NotFoundMessage } from "@/components/common/NotFoundMessage";
import { PageBanner } from "@/components/common/PageBanner";
import { QuoteItemRow } from "@/components/quote/QuoteItemRow";
import { QuoteNotice } from "@/components/quote/QuoteNotice";
import { QuoteOfferModal } from "@/components/quote/QuoteOfferModal";
import { QuoteSummary } from "@/components/quote/QuoteSummary";
import { Button } from "@/components/ui/button";
import { QUOTE_PATH } from "@/constants/quote";
import { ApiError } from "@/lib/api/client";
import { answerQuote, getCustomerQuote } from "@/lib/api/quote";
import { buildMeta } from "@/lib/seo";
import { formatDate } from "@/utils/format";
import { quoteTotals } from "@/utils/quote";

export async function loader({ params }: Route.LoaderArgs) {
  try {
    return { quote: (await getCustomerQuote(params.token)).data, token: params.token };
  } catch (err) {
    // A malformed token fails validation, which is a bad link too.
    if (err instanceof ApiError && [400, 404, 422].includes(err.status ?? 0)) throw new Response("Not Found", { status: 404 });
    throw err;
  }
}

export function meta({ matches, params }: Route.MetaArgs) {
  return buildMeta(matches, { title: "Your quotation", path: `${QUOTE_PATH}/${params.token}`, seo: { noindex: true } });
}

export function ErrorBoundary() {
  const error = useRouteError();
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return missing ? (
    <NotFoundMessage
      eyebrow="Link not found"
      title="This link isn't valid"
      message="It may be incomplete, or the quotation was removed. Check the latest email from us."
    />
  ) : (
    <NotFoundMessage eyebrow="Error" title="Something went wrong" message="We couldn't load your quotation just now. Please try again shortly." />
  );
}

export default function QuotePage({ loaderData }: Route.ComponentProps) {
  const { token } = loaderData;
  const [quote, setQuote] = useState(loaderData.quote);
  const [keptIds, setKeptIds] = useState(() => quote.response?.item_ids ?? quote.items.map((i) => i.item_id));
  const [offerOpen, setOfferOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canAccept = quote.status === "sent" || quote.status === "offered";
  const totals = quoteTotals(quote, keptIds);

  const toggle = (id: string) => setKeptIds((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));

  async function send(offer?: { offer_total: number; message?: string }) {
    setSending(true);
    setError(null);
    try {
      setQuote((await answerQuote(token, { item_ids: keptIds, ...offer })).data);
      setOfferOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't send your answer. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main>
      <PageBanner
        title={`Quotation ${quote.quote_number}`}
        breadcrumbs={[{ label: "Quotation" }]}
        description={`For ${quote.customer_name}${quote.valid_until ? `. Valid until ${formatDate(quote.valid_until)}.` : ""}`}
      />
      <section className="bg-bg-2">
        <div className="mx-auto max-w-site px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <QuoteNotice status={quote.status} />
          {quote.items.length > 0 && (
            <div className="grid items-start gap-8 lg:grid-cols-3">
              <div className="rounded-lg bg-bg px-5 shadow-soft sm:px-7 lg:col-span-2">
                {canAccept && quote.items.length > 1 && (
                  <p className="border-b border-border py-4 text-sm text-fg-muted">Don't need something? Remove it and the total updates.</p>
                )}
                <ul className="divide-y divide-border">
                  {quote.items.map((item) => (
                    <QuoteItemRow
                      key={item.item_id}
                      item={item}
                      kept={keptIds.includes(item.item_id)}
                      onToggle={canAccept && quote.items.length > 1 ? () => toggle(item.item_id) : undefined}
                    />
                  ))}
                </ul>
                {quote.note && <p className="border-t border-border py-5 text-sm whitespace-pre-wrap text-fg-muted">{quote.note}</p>}
              </div>
              <div className="lg:sticky lg:top-28">
                <QuoteSummary {...totals} offer={quote.response?.offer_total ?? null} offerAgreed={quote.status !== "offered"}>
                  {canAccept && (
                    <div className="mt-6 space-y-3">
                      <Button className="w-full" disabled={!keptIds.length || sending} onClick={() => void send()}>
                        {sending && !offerOpen ? "Sending…" : "Accept quotation"}
                      </Button>
                      {quote.status === "sent" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-full text-ink-fg hover:bg-ink-3"
                          disabled={!keptIds.length || sending}
                          onClick={() => {
                            setError(null);
                            setOfferOpen(true);
                          }}
                        >
                          Make an offer
                        </Button>
                      )}
                      {!keptIds.length && <p className="text-sm text-ink-muted">Keep at least one part to continue.</p>}
                      {error && !offerOpen && (
                        <p role="alert" className="text-sm text-danger">
                          {error}
                        </p>
                      )}
                    </div>
                  )}
                </QuoteSummary>
              </div>
            </div>
          )}
        </div>
      </section>
      <QuoteOfferModal
        open={offerOpen}
        onOpenChange={setOfferOpen}
        shipping={totals.shipping}
        total={totals.total}
        sending={sending}
        error={error}
        onSend={(offer_total, message) => void send({ offer_total, message: message || undefined })}
      />
    </main>
  );
}
