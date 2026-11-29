import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SUPPORT_EMAIL } from "@/constants/contact";

interface PolicyContactCardProps {
  title?: string;
  message: string;
}

/** Dark call-out closing a policy page, with a mail-us button. */
export function PolicyContactCard({ title = "Need help?", message }: PolicyContactCardProps) {
  return (
    <div className="flex flex-col items-start gap-6 rounded-lg bg-ink p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-ink-fg">{title}</h2>
        <p className="mt-2 text-ink-muted">{message}</p>
      </div>
      <Button asChild size="sm" className="shrink-0">
        <a href={`mailto:${SUPPORT_EMAIL}`}>
          <Mail className="h-4 w-4" />
          Contact us
        </a>
      </Button>
    </div>
  );
}
