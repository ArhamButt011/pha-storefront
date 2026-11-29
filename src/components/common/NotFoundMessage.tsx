import { Link } from "react-router-dom";
import { ArrowLeft, SearchX } from "lucide-react";
import { Eyebrow } from "@/components/common/Eyebrow";
import { Button } from "@/components/ui/button";

interface NotFoundMessageProps {
  title?: string;
  message?: string;
  eyebrow?: string;
}

/** Friendly 404 body, shown inside the normal navbar and footer. */
export function NotFoundMessage({
  title = "Page not found",
  message = "The page you're looking for has moved or no longer exists.",
  eyebrow = "Error 404",
}: NotFoundMessageProps) {
  return (
    <main className="bg-bg-2">
      <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center gap-5 px-4 pt-36 pb-20 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-ink text-accent">
          <SearchX className="h-9 w-9" />
        </span>
        <Eyebrow align="center">{eyebrow}</Eyebrow>
        <h1 className="font-display text-4xl leading-tight font-bold text-fg sm:text-5xl">{title}</h1>
        <p className="max-w-md text-lg text-fg-muted">{message}</p>
        <div className="flex flex-wrap justify-center gap-3 pt-3">
          <Button asChild>
            <Link to="/shop">Browse parts</Link>
          </Button>
          <Button asChild variant="dark">
            <Link to="/">
              <ArrowLeft className="h-4 w-4" />
              Home
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
