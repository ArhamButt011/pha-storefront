import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import { useChatLauncher } from "@/context/ChatLauncherContext";
import { usePageProduct } from "@/hooks/usePageProduct";

interface ChatProductLinkProps {
  disabled: boolean;
}

/** Links the product being viewed to the next message, or shows it linked. */
export function ChatProductLink({ disabled }: ChatProductLinkProps) {
  const { product, setProduct } = useChatLauncher();
  const pageProduct = usePageProduct();

  if (product) {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-accent bg-bg-2 p-2">
        {product.image ? (
          <ResponsiveImage image={{ src: product.image }} fallbackAlt="" sizes="40px" className="h-10 w-10 shrink-0 rounded-md bg-bg-3 object-cover" />
        ) : null}
        <span className="min-w-0 flex-1">
          <span className="block text-xs text-fg-muted">Asking about</span>
          <span className="block truncate text-sm font-bold text-fg">{product.title}</span>
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled={disabled}
          aria-label={`Remove ${product.title}`}
          onClick={() => setProduct(null)}
          className="h-8 w-8 shrink-0"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    );
  }
  if (!pageProduct) return null;
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      disabled={disabled}
      onClick={() => setProduct(pageProduct)}
      className="h-10 w-full justify-start rounded-lg px-3 text-sm normal-case"
    >
      <Plus className="h-4 w-4 shrink-0" />
      <span className="truncate">Add this product: {pageProduct.title}</span>
    </Button>
  );
}
