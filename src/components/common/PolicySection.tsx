import { CircleCheck } from "lucide-react";

interface PolicySectionProps {
  title?: string;
  points: readonly string[];
}

/** Card with an optional heading and a ticked list of policy points. */
export function PolicySection({ title, points }: PolicySectionProps) {
  return (
    <section className="rounded-lg border border-border bg-bg p-6 shadow-soft sm:p-8">
      {title && <h2 className="mb-6 font-display text-2xl font-bold text-fg">{title}</h2>}
      <ul className="space-y-4">
        {points.map((point) => (
          <li key={point} className="flex gap-3 leading-relaxed text-fg-muted">
            <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
