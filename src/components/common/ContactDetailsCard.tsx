import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import {
  STORE_ADDRESS,
  STORE_MAP_URL,
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
  SUPPORT_PHONE_DISPLAY,
} from "@/constants/contact";

interface DetailRow {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

const ROWS: DetailRow[] = [
  { icon: MapPin, label: "Address", value: STORE_ADDRESS, href: STORE_MAP_URL, external: true },
  { icon: Phone, label: "Phone", value: SUPPORT_PHONE_DISPLAY, href: `tel:${SUPPORT_PHONE}` },
  { icon: Mail, label: "Email", value: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` },
];

/** Address, phone and email in one consistently formatted card. */
export function ContactDetailsCard() {
  return (
    <address className="rounded-lg border border-border bg-bg p-6 not-italic shadow-soft sm:p-8">
      <h2 className="font-display text-2xl font-bold text-fg">Contact Details</h2>
      <ul className="mt-6 space-y-5">
        {ROWS.map(({ icon: Icon, label, value, href, external }) => (
          <li key={label} className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-accent text-accent-fg">
              <Icon className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-display text-sm font-semibold tracking-wide text-fg-muted uppercase">{label}</span>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="font-medium break-words text-fg transition-colors hover:text-accent"
              >
                {value}
              </a>
            </span>
          </li>
        ))}
      </ul>
    </address>
  );
}
