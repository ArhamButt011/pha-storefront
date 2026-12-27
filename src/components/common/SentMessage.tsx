import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";

/** Centred tick with whatever follows a form that went through. */
export function SentMessage({ children }: { children: ReactNode }) {
  return (
    <div role="status" className="flex flex-col items-center gap-4 py-6 text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-ink text-ok">
        <CheckCircle2 className="h-9 w-9" />
      </span>
      {children}
    </div>
  );
}
