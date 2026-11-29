import { Link } from "react-router-dom";
import { ChevronsRight } from "lucide-react";

export interface FooterLink {
  label: string;
  to: string;
}

interface FooterLinkListProps {
  title: string;
  links: FooterLink[];
}

/** Footer column heading with a chevron-bulleted link list. */
export function FooterLinkList({ title, links }: FooterLinkListProps) {
  return (
    <div>
      <h4 className="mb-7 font-display text-card font-bold text-ink-fg">{title}</h4>
      <ul className="space-y-4">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="group flex items-center gap-3 font-semibold text-ink-subtle transition-colors hover:text-accent">
              <ChevronsRight className="h-5 w-5 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
