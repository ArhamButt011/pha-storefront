import { padTwo } from "@/utils/format";

interface ProcessStepProps {
  index: number;
  title: string;
  description: string;
  image: string;
  // Dotted arrow pointing at the next step, hidden below lg.
  showArrow?: boolean;
}

function DottedArrow() {
  return (
    <svg viewBox="0 0 32 14" aria-hidden className="h-3.5 w-8 fill-none stroke-current">
      <path d="M1 7h22" strokeWidth="2" strokeDasharray="2 2.5" />
      <path d="M24 2l5 5-5 5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Numbered photo step for "how it works" rows. */
export function ProcessStep({ index, title, description, image, showArrow = false }: ProcessStepProps) {
  return (
    <div className="group relative flex flex-col items-center text-center">
      <div className="relative w-55 max-w-full">
        <div className="h-48 overflow-hidden rounded-2xl">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <span className="absolute top-4 -left-4 flex h-15 w-15 items-center justify-center rounded-lg border-3 border-bg bg-accent font-display text-2xl font-bold text-accent-fg shadow-soft">
          {padTwo(index + 1)}
        </span>
      </div>
      {showArrow && (
        <span className="absolute top-22 -right-10 hidden text-accent lg:block">
          <DottedArrow />
        </span>
      )}
      <h3 className="mt-8 font-display text-card font-bold text-fg">{title}</h3>
      <p className="mt-4 leading-relaxed text-fg-muted">{description}</p>
    </div>
  );
}
