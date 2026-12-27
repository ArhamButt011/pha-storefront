import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

// False until the saved cart loads, so /checkout never bounces a real cart.
export function useHasRehydrated(): boolean {
  return useSelector((state: RootState) => {
    const persist = (state as RootState & { _persist?: { rehydrated: boolean } })._persist;
    return persist?.rehydrated ?? false;
  });
}
