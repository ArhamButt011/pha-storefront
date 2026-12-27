import type { Config } from "@react-router/dev/config";

export default {
  // App-wide SSR, so Google's crawler sees real product pages.
  ssr: true,
  // Keeps the src/ layout instead of the framework's default app/.
  appDirectory: "src",
} satisfies Config;
