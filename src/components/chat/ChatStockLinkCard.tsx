import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { ChatStockLink } from "@/types/chat";

interface ChatStockLinkCardProps {
  link: ChatStockLink;
}

// Same-origin URLs become router paths; anything not http(s) is dropped.
function resolveHref(url: string): { internal: boolean; href: string } | null {
  if (typeof window === "undefined") return null;
  try {
    const parsed = new URL(url, window.location.href);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    if (parsed.origin === window.location.origin) {
      return { internal: true, href: `${parsed.pathname}${parsed.search}${parsed.hash}` };
    }
    return { internal: false, href: parsed.href };
  } catch {
    return null;
  }
}

/** One shared listing: thumbnail, title and subtitle linking to the product. */
export function ChatStockLinkCard({ link }: ChatStockLinkCardProps) {
  const target = resolveHref(link.url);
  const content: ReactNode = (
    <>
      {link.image_url ? (
        <img
          src={link.image_url}
          alt=""
          loading="lazy"
          className="h-14 w-14 shrink-0 rounded-md bg-bg-3 object-cover"
        />
      ) : null}
      <span className="min-w-0 flex-1">
        <span className="block truncate font-display text-sm font-bold text-fg">{link.title}</span>
        {link.subtitle ? <span className="block truncate text-xs text-fg-muted">{link.subtitle}</span> : null}
      </span>
    </>
  );
  const className =
    "flex w-full items-center gap-3 rounded-lg border border-border bg-bg p-2 text-left transition-colors hover:border-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

  if (!target) return <div className={className}>{content}</div>;
  if (target.internal) {
    return (
      <Link to={target.href} className={className}>
        {content}
      </Link>
    );
  }
  return (
    <a href={target.href} className={className}>
      {content}
    </a>
  );
}
