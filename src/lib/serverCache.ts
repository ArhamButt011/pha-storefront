// Short-lived memory cache for catalogue-wide reads shared by many loaders.

interface Entry {
  value: Promise<unknown>;
  expires: number;
}

const entries = new Map<string, Entry>();

// NOTE: one store per deployment, so keys never need the tenant in them.
export function cached<T>(key: string, ttlMs: number, load: () => Promise<T>): Promise<T> {
  const hit = entries.get(key);
  if (hit && hit.expires > Date.now()) return hit.value as Promise<T>;
  const value = load();
  entries.set(key, { value, expires: Date.now() + ttlMs });
  // A failed read must be retried by the next request, not remembered.
  value.catch(() => {
    if (entries.get(key)?.value === value) entries.delete(key);
  });
  return value;
}
