import { SectionHeading } from "@/components/common/SectionHeading";
import { stripHtml } from "@/lib/seo";
import { cn } from "@/utils/cn";

interface ListingIntroProps {
  eyebrow: string;
  title: string;
  // Plain text from the dashboard; blank lines split paragraphs.
  text: string;
  className?: string;
}

/** Crawlable copy under a listing grid, unique to that category or vehicle. */
export function ListingIntro({ eyebrow, title, text, className }: ListingIntroProps) {
  const paragraphs = stripHtml(text)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (paragraphs.length === 0) return null;

  return (
    <section className={cn("border-t border-border pt-12", className)}>
      <SectionHeading eyebrow={eyebrow} title={title} />
      <div className="mt-6 max-w-3xl space-y-4 leading-relaxed text-fg-muted">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </section>
  );
}
