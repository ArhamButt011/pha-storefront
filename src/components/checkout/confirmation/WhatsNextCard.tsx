import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { WhatsNextItem } from "@/constants/checkout";

interface WhatsNextCardProps {
  item: WhatsNextItem;
  icon: LucideIcon;
}

export function WhatsNextCard({ item, icon: Icon }: WhatsNextCardProps) {
  const content = item.action && (
    <>
      {item.action.label} <ArrowRight className="h-4 w-4" />
    </>
  );
  return (
    <div className="flex flex-col rounded-lg border border-border bg-bg p-6 transition-colors hover:border-accent">
      <span className="flex h-12 w-12 items-center justify-center rounded-md bg-accent text-accent-fg">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 font-display text-xl font-bold text-fg">{item.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">{item.description}</p>
      {item.action && (
        <Button asChild variant="outline" size="sm" className="mt-5 self-start">
          {item.action.href.startsWith("/") ? <Link to={item.action.href}>{content}</Link> : <a href={item.action.href}>{content}</a>}
        </Button>
      )}
    </div>
  );
}
