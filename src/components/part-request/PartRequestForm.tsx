import { useId, useState } from "react";
import { TextField } from "@/components/common/TextField";
import { Button } from "@/components/ui/button";
import { FormLabel } from "@/components/ui/form-label";
import { Textarea } from "@/components/ui/textarea";
import { REQUEST_LIMITS } from "@/constants/customerRequests";
import type { SelectedVehicle } from "@/context/VehicleContext";
import { useSubmit } from "@/hooks/useSubmit";
import { submitPartRequest } from "@/lib/api/customerRequests";
import type { RequestedVehicle } from "@/types/customerRequest";

interface PartRequestFormProps {
  // Fill in what the shopper already told us.
  vehicle: SelectedVehicle | null;
  search: string;
  onSent: () => void;
}

/** Asks staff to find a part that isn't in the shop. */
export function PartRequestForm({ vehicle, search, onSent }: PartRequestFormProps) {
  const messageId = useId();
  const [part, setPart] = useState(search.slice(0, REQUEST_LIMITS.part));
  const [car, setCar] = useState<RequestedVehicle>({
    make: vehicle?.make ?? "",
    model: vehicle?.model ?? "",
    year: vehicle?.year_from ?? "",
    rego: "",
    vin: "",
  });
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState({ name: "", email: "", phone: "" });
  const { busy, error, submit } = useSubmit();

  const carField = (key: keyof RequestedVehicle) => ({
    value: car[key],
    onChange: (value: string) => setCar((current) => ({ ...current, [key]: value })),
    maxLength: REQUEST_LIMITS.text,
  });
  const contactField = (key: keyof typeof contact) => ({
    value: contact[key],
    onChange: (value: string) => setContact((current) => ({ ...current, [key]: value })),
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void submit(async () => {
      await submitPartRequest({
        name: contact.name.trim(),
        email: contact.email.trim(),
        phone: contact.phone.trim() || undefined,
        vehicle: car,
        part: part.trim(),
        message: message.trim() || undefined,
        search: search.slice(0, REQUEST_LIMITS.search) || undefined,
      });
      onSent();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <TextField label="Part you need" value={part} onChange={setPart} maxLength={REQUEST_LIMITS.part} placeholder="e.g. Front left headlight" required />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <TextField label="Make" {...carField("make")} />
        <TextField label="Model" {...carField("model")} />
        <TextField label="Year" inputMode="numeric" {...carField("year")} />
        <TextField label="Rego" autoCapitalize="characters" {...carField("rego")} />
        <div className="col-span-2">
          <TextField label="VIN" autoCapitalize="characters" {...carField("vin")} />
        </div>
      </div>
      <div className="space-y-2">
        <FormLabel htmlFor={messageId}>Anything else?</FormLabel>
        <Textarea id={messageId} value={message} onChange={(e) => setMessage(e.target.value)} maxLength={REQUEST_LIMITS.message} rows={3} />
      </div>
      <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
        <TextField label="Your name" autoComplete="name" required {...contactField("name")} />
        <TextField label="Phone" type="tel" autoComplete="tel" {...contactField("phone")} />
      </div>
      <TextField label="Email" type="email" autoComplete="email" required {...contactField("email")} />
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
      <Button type="submit" className="w-full" disabled={busy}>
        {busy ? "Sending…" : "Send request"}
      </Button>
    </form>
  );
}
