import { PhoneCall } from "lucide-react";
import { SUPPORT_PHONE, SUPPORT_PHONE_DISPLAY } from "@/constants/contact";
import { cn } from "@/utils/cn";

interface PhoneLinkProps {
  // Text before the number, e.g. "Call :".
  prefix?: string;
  // "pill": filled accent circle; "rule": outline icon, divider, big number.
  variant?: "pill" | "rule";
  size?: "sm" | "lg";
  className?: string;
}

/** Store phone number with an accent phone icon. */
export function PhoneLink({ prefix, variant = "pill", size = "sm", className }: PhoneLinkProps) {
  const href = `tel:${SUPPORT_PHONE}`;

  if (variant === "rule") {
    return (
      <a href={href} className={cn("group inline-flex items-center gap-3 font-display font-bold", className)}>
        <PhoneCall className="h-7 w-7 text-accent" strokeWidth={1.6} />
        <span className="h-10 w-px bg-ink-border" />
        <span className="text-3xl transition-colors group-hover:text-accent">{SUPPORT_PHONE_DISPLAY}</span>
      </a>
    );
  }

  const lg = size === "lg";
  return (
    <a href={href} className={cn("group inline-flex items-center gap-3 font-display font-bold", className)}>
      <span
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full bg-accent text-accent-fg transition-transform group-hover:scale-105",
          lg ? "h-14 w-14" : "h-10 w-10",
        )}
      >
        <PhoneCall className={lg ? "h-6 w-6" : "h-4 w-4"} />
      </span>
      <span className={cn("whitespace-nowrap transition-colors group-hover:text-accent", lg ? "text-2xl" : "text-lg")}>
        {prefix && <span className="mr-1">{prefix}</span>}
        {SUPPORT_PHONE_DISPLAY}
      </span>
    </a>
  );
}
