import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

interface InquiryModalContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  openInquiry: () => void;
}

const InquiryModalContext = createContext<InquiryModalContextValue | null>(null);

/** One shared enquiry modal, opened from the header and page CTAs. */
export function InquiryModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const value = useMemo(() => ({ open, setOpen, openInquiry: () => setOpen(true) }), [open]);
  return <InquiryModalContext.Provider value={value}>{children}</InquiryModalContext.Provider>;
}

export function useInquiryModal() {
  const ctx = useContext(InquiryModalContext);
  if (!ctx) throw new Error("useInquiryModal must be used within an InquiryModalProvider");
  return ctx;
}
