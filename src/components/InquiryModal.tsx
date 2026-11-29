import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Eyebrow } from "@/components/common/Eyebrow";
import { Modal, ModalContent, ModalHeader, ModalTitle, ModalDescription } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { FormLabel } from "@/components/ui/form-label";

interface Props {
  open: boolean;
  onOpenChange: (o: boolean) => void;
}

const SUBJECTS = [
  "General Inquiry",
  "Parts Request",
  "Trade Account",
  "Warranty & Returns",
  "Bulk / Wholesale Order",
  "Other",
];

export function InquiryModal({ open, onOpenChange }: Props) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleChange(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/inquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone || undefined,
          subject: form.subject,
          message: form.message,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.message || "Something went wrong. Please try again.");
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleClose(o: boolean) {
    if (!o) {
      setTimeout(() => {
        setSent(false);
        setError(null);
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      }, 300);
    }
    onOpenChange(o);
  }

  return (
    <Modal open={open} onOpenChange={handleClose}>
      <ModalContent className="max-w-xl">
        {sent ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-ink text-ok">
              <CheckCircle2 className="h-9 w-9" />
            </span>
            <ModalTitle>Enquiry sent</ModalTitle>
            <ModalDescription>Thanks, our team will get back to you as soon as possible.</ModalDescription>
            <Button size="sm" onClick={() => handleClose(false)} className="mt-2">
              Close
            </Button>
          </div>
        ) : (
          <>
            <ModalHeader>
              <Eyebrow>Get in touch</Eyebrow>
              <ModalTitle>Send an enquiry</ModalTitle>
              <ModalDescription>Share your vehicle details or part number and we&apos;ll help you find the right product.</ModalDescription>
            </ModalHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <FormLabel htmlFor="inquiry-name" required>
                    Name
                  </FormLabel>
                  <Input
                    id="inquiry-name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <FormLabel htmlFor="inquiry-phone">Phone</FormLabel>
                  <Input
                    id="inquiry-phone"
                    placeholder="(03) XXXX XXXX"
                    value={form.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <FormLabel htmlFor="inquiry-email" required>
                  Email
                </FormLabel>
                <Input
                  id="inquiry-email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <FormLabel required>Subject</FormLabel>
                <Select
                  value={form.subject}
                  onValueChange={(v) => handleChange("subject", v)}
                  placeholder="Select a subject…"
                  options={SUBJECTS.map((s) => ({ value: s, label: s }))}
                />
              </div>

              <div className="space-y-2">
                <FormLabel htmlFor="inquiry-message" required>
                  Message
                </FormLabel>
                <Textarea
                  id="inquiry-message"
                  placeholder="Tell us what you need…"
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  rows={4}
                  required
                />
              </div>

              {error && <p className="text-sm text-danger">{error}</p>}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-accent-fg/30 border-t-accent-fg" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send enquiry
                  </>
                )}
              </Button>
            </form>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
