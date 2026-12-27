import { cn } from "@/utils/cn";

export type ButtonVariant = "primary" | "dark" | "secondary" | "ghost" | "outline" | "danger" | "bare";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

// ring-inset: the notch clip-path would otherwise clip an outer focus ring.
const base =
  "relative inline-flex items-center justify-center overflow-hidden font-sans font-bold uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

const variants: Record<Exclude<ButtonVariant, "bare">, string> = {
  primary: "bg-accent text-accent-fg hover:bg-ink hover:text-ink-fg",
  dark: "bg-ink text-ink-fg hover:bg-accent hover:text-accent-fg",
  secondary: "border border-border bg-bg-2 text-fg hover:border-accent hover:text-accent",
  ghost: "bg-transparent text-fg hover:bg-bg-2",
  outline: "border border-border bg-transparent text-fg hover:border-accent hover:text-accent",
  danger: "bg-danger text-danger-fg hover:brightness-95",
};

// Solid rectangles get the notched "ticket" edge; bordered ones would lose it.
const NOTCHED: ButtonVariant[] = ["primary", "dark", "danger"];

const sizes: Record<ButtonSize, string> = {
  sm: "h-12 gap-2 rounded-none px-6 text-base",
  md: "h-15 gap-2.5 rounded-none px-7 text-lg",
  lg: "h-16 gap-3 rounded-none px-9 text-lg",
  icon: "h-10 w-10 rounded-full p-0 normal-case",
};

export function buttonClassName({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  // Tiles and icon triggers that bring their own surface.
  if (variant === "bare") return cn(className);
  const notch = size !== "icon" && NOTCHED.includes(variant);
  return cn(base, variants[variant], sizes[size], notch && "btn-notch", className);
}
