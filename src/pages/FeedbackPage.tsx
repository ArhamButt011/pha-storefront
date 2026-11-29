import { useEffect, useRef, useState } from "react";
import { Link, isRouteErrorResponse, useRouteError, useSearchParams } from "react-router-dom";
import { CheckCircle2, Heart } from "lucide-react";
import type { Route } from "./+types/FeedbackPage";
import { Eyebrow } from "@/components/common/Eyebrow";
import { NotFoundMessage } from "@/components/common/NotFoundMessage";
import { PageBanner } from "@/components/common/PageBanner";
import { FeedbackItemRow } from "@/components/feedback/FeedbackItemRow";
import { Button } from "@/components/ui/button";
import { FEEDBACK_PATH, HAPPY_RATING, RATING_MAX, RATING_MIN } from "@/constants/feedback";
import { ApiError } from "@/lib/api/client";
import { getFeedbackForm, submitFeedback } from "@/lib/api/feedback";
import { buildMeta } from "@/lib/seo";
import type { FeedbackItem } from "@/types/feedback";

interface Draft {
  rating: number | null;
  comment: string;
}

export async function loader({ params }: Route.LoaderArgs) {
  try {
    return { form: (await getFeedbackForm(params.token)).data, token: params.token };
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) throw new Response("Not Found", { status: 404 });
    throw err;
  }
}

export function meta({ matches, params }: Route.MetaArgs) {
  return buildMeta(matches, {
    title: "How was your order?",
    path: `${FEEDBACK_PATH}/${params.token}`,
    seo: { noindex: true },
  });
}

export function ErrorBoundary() {
  const error = useRouteError();
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return missing ? (
    <NotFoundMessage
      eyebrow="Link expired"
      title="This link isn't valid"
      message="It may be incomplete or out of date. Check the latest email from us."
    />
  ) : (
    <NotFoundMessage
      eyebrow="Error"
      title="Something went wrong"
      message="We couldn't load your order just now. Please try again shortly."
    />
  );
}

const draftsFrom = (items: FeedbackItem[]) =>
  Object.fromEntries(items.map((i) => [i.item_id, { rating: i.rating, comment: i.comment ?? "" }])) as Record<string, Draft>;

/** The email's star, valid only if it names a product on this order. */
function emailRating(params: URLSearchParams, items: FeedbackItem[]) {
  const itemId = params.get("item");
  const rating = Number(params.get("rating"));
  const valid = items.some((i) => i.item_id === itemId) && Number.isInteger(rating) && rating >= RATING_MIN && rating <= RATING_MAX;
  return valid ? { itemId: itemId as string, rating } : null;
}

export default function FeedbackPage({ loaderData }: Route.ComponentProps) {
  const { form, token } = loaderData;
  const [searchParams] = useSearchParams();
  const [drafts, setDrafts] = useState(() => draftsFrom(form.items));
  const [savedStar, setSavedStar] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const autoSaved = useRef(false);

  // Saved from the browser only: mail scanners prefetch links, never run JS.
  useEffect(() => {
    if (autoSaved.current) return;
    autoSaved.current = true;
    const picked = emailRating(searchParams, form.items);
    if (!picked) return;
    setDrafts((d) => ({ ...d, [picked.itemId]: { ...d[picked.itemId], rating: picked.rating } }));
    submitFeedback(token, [{ item_id: picked.itemId, rating: picked.rating }])
      .then(() => setSavedStar(true))
      .catch(() => setError("We couldn't save that rating. Pick it again below."));
  }, [searchParams, form.items, token]);

  const update = (itemId: string, patch: Partial<Draft>) => setDrafts((d) => ({ ...d, [itemId]: { ...d[itemId], ...patch } }));
  const rated = form.items.filter((i) => drafts[i.item_id]?.rating);
  const happy = rated.find((i) => (drafts[i.item_id].rating ?? 0) >= HAPPY_RATING && i.product_slug);

  async function handleSubmit() {
    setSubmitting(true);
    setError(null);
    try {
      const ratings = rated.map((i) => ({ item_id: i.item_id, rating: drafts[i.item_id].rating as number, comment: drafts[i.item_id].comment }));
      await submitFeedback(token, ratings);
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't send your feedback. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <main className="bg-bg-2">
        <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center gap-5 px-4 pt-36 pb-20 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-ink text-ok">
            <CheckCircle2 className="h-9 w-9" />
          </span>
          <Eyebrow align="center">Feedback sent</Eyebrow>
          <h1 className="font-display text-4xl leading-tight font-bold text-fg sm:text-5xl">
            Thanks{form.first_name ? `, ${form.first_name}` : ""}!
          </h1>
          <p className="text-lg text-fg-muted">
            Your feedback goes straight to {form.store_name || "our team"} and helps us stock better parts.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-3">
            {happy ? (
              <Button asChild variant="dark">
                <Link to={`/product/${happy.product_slug}`}>
                  <Heart className="h-4 w-4" />
                  Love it? Tell others
                </Link>
              </Button>
            ) : null}
            <Button asChild>
              <Link to="/shop">Keep shopping</Link>
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main>
      <PageBanner
        title={`Hi${form.first_name ? ` ${form.first_name}` : ""}, how's your order?`}
        breadcrumbs={[{ label: "Order feedback" }]}
        description={`Order ${form.order_number}. Rate each part: it takes a few seconds and helps ${form.store_name || "us"} a lot.`}
      />
      <section className="bg-bg-2">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
          {savedStar ? (
            <p role="status" className="mb-6 flex items-center gap-2 rounded-lg border border-ok/30 bg-ok/10 px-4 py-3 text-sm font-medium text-ok">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Got your rating, thanks! Add a comment or rate the rest below.
            </p>
          ) : null}
          <div className="space-y-4">
            {form.items.map((item) => (
              <FeedbackItemRow
                key={item.item_id}
                item={item}
                rating={drafts[item.item_id]?.rating ?? null}
                comment={drafts[item.item_id]?.comment ?? ""}
                onRate={(rating) => update(item.item_id, { rating })}
                onComment={(comment) => update(item.item_id, { comment })}
                disabled={submitting}
              />
            ))}
          </div>
          {error ? (
            <p role="alert" className="mt-4 text-sm text-danger">
              {error}
            </p>
          ) : null}
          <Button type="button" className="mt-8 w-full sm:w-auto" disabled={!rated.length || submitting} onClick={handleSubmit}>
            {submitting ? "Sending…" : "Send feedback"}
          </Button>
        </div>
      </section>
    </main>
  );
}
