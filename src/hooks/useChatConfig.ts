import { useEffect, useState } from "react";
import { getChatConfig } from "@/lib/api/chat";
import type { ChatPublicConfig } from "@/types/chat";

/** Client-only, so SSR never renders chat and a failure just hides it. */
export function useChatConfig() {
  const [config, setConfig] = useState<ChatPublicConfig | null>(null);

  useEffect(() => {
    let active = true;
    getChatConfig()
      .then((res) => active && setConfig(res.data))
      .catch(() => active && setConfig(null));
    return () => {
      active = false;
    };
  }, []);

  return config;
}
