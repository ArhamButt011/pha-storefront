import { useState } from "react";
import { SentMessage } from "@/components/common/SentMessage";
import { PartRequestForm } from "@/components/part-request/PartRequestForm";
import { Button } from "@/components/ui/button";
import { Modal, ModalContent, ModalDescription, ModalHeader, ModalTitle } from "@/components/ui/modal";
import type { SelectedVehicle } from "@/context/VehicleContext";

interface PartRequestModalProps {
  onClose: () => void;
  vehicle: SelectedVehicle | null;
  search: string;
}

/** Mounted only while open, so each request starts from a clean form. */
export function PartRequestModal({ onClose, vehicle, search }: PartRequestModalProps) {
  const [sent, setSent] = useState(false);

  return (
    <Modal open onOpenChange={onClose}>
      <ModalContent className="max-w-xl">
        {sent ? (
          <SentMessage>
            <ModalTitle>Request sent</ModalTitle>
            <ModalDescription>We'll look for your part and email you what we find.</ModalDescription>
            <Button size="sm" onClick={onClose} className="mt-2">
              Close
            </Button>
          </SentMessage>
        ) : (
          <>
            <ModalHeader>
              <ModalTitle>Request a part</ModalTitle>
              <ModalDescription>Tell us what you need and what it's for. We'll reply with a price if we can get it.</ModalDescription>
            </ModalHeader>
            <PartRequestForm vehicle={vehicle} search={search} onSent={() => setSent(true)} />
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
