import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

interface SearchModalContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  openModal: () => void;
}

const SearchModalContext = createContext<SearchModalContextValue | null>(null);

// One modal for the app, so its filters survive navigating away.
export function SearchModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const value = useMemo(() => ({ open, setOpen, openModal: () => setOpen(true) }), [open]);
  return <SearchModalContext.Provider value={value}>{children}</SearchModalContext.Provider>;
}

export function useSearchModal() {
  const ctx = useContext(SearchModalContext);
  if (!ctx) throw new Error("useSearchModal must be used within a SearchModalProvider");
  return ctx;
}
