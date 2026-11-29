import { cn } from "@/utils/cn";

interface RichContentProps {
  // Sanitised by the API before it is stored; rendered as-is here.
  html: string;
  className?: string;
}

// Readable article typography from design tokens; no typography plugin here.
const PROSE =
  "text-base leading-relaxed text-fg-muted sm:text-lg " +
  "[&_h1]:mt-12 [&_h1]:mb-4 [&_h1]:font-display [&_h1]:text-4xl [&_h1]:leading-tight [&_h1]:font-bold [&_h1]:text-fg " +
  "[&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:leading-tight [&_h2]:font-bold [&_h2]:text-fg " +
  "[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:font-display [&_h3]:text-2xl [&_h3]:font-bold [&_h3]:text-fg " +
  "[&_h4]:mt-6 [&_h4]:mb-2 [&_h4]:font-display [&_h4]:text-xl [&_h4]:font-bold [&_h4]:text-fg " +
  "[&_p]:my-5 [&_strong]:font-semibold [&_strong]:text-fg " +
  "[&_a]:font-semibold [&_a]:text-fg [&_a]:underline [&_a]:decoration-accent [&_a]:decoration-2 " +
  "[&_a]:underline-offset-4 [&_a:hover]:text-accent " +
  "[&_ul]:my-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-5 [&_ol]:list-decimal [&_ol]:pl-6 " +
  "[&_li]:my-2 [&_li]:pl-1 [&_li::marker]:text-accent [&_ol_li::marker]:font-display [&_ol_li::marker]:font-bold " +
  "[&_blockquote]:my-8 [&_blockquote]:rounded-r-lg [&_blockquote]:border-l-4 [&_blockquote]:border-accent " +
  "[&_blockquote]:bg-bg-2 [&_blockquote]:px-6 [&_blockquote]:py-5 [&_blockquote]:font-display " +
  "[&_blockquote]:text-xl [&_blockquote]:font-semibold [&_blockquote]:text-fg " +
  "[&_img]:my-8 [&_img]:rounded-lg [&_img]:shadow-soft " +
  "[&_hr]:my-10 [&_hr]:border-border [&_code]:rounded-xs [&_code]:bg-bg-2 [&_code]:px-1.5 [&_code]:text-fg " +
  "[&_table]:my-8 [&_table]:w-full [&_table]:text-base [&_td]:border [&_td]:border-border [&_td]:p-3 " +
  "[&_th]:border [&_th]:border-ink-border [&_th]:bg-ink [&_th]:p-3 [&_th]:text-left [&_th]:font-display " +
  "[&_th]:font-bold [&_th]:text-ink-fg [&_th]:uppercase " +
  "[&>*:first-child]:mt-0";

/** Dashboard-authored HTML (articles, custom pages) with prose styling. */
export function RichContent({ html, className }: RichContentProps) {
  return <div className={cn(PROSE, className)} dangerouslySetInnerHTML={{ __html: html }} />;
}
