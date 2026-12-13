import { Home, CreditCard, Store, MapPin } from "lucide-react";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { AddressFieldGroup } from "@/components/checkout/AddressFieldGroup";
import { CheckoutPanel } from "@/components/checkout/CheckoutPanel";
import { CheckoutField } from "@/components/checkout/CheckoutField";
import { ADDRESS_TYPE_OPTIONS, PICKUP_LOCATION } from "@/constants/checkout";
import type { AddressFields, AddressType, DeliveryMethod } from "@/types/checkout";
import type { ShippingErrors } from "@/utils/checkoutValidation";

interface AddressSectionProps {
  deliveryMethod: DeliveryMethod;
  shippingAddress: AddressFields;
  onShippingChange: (patch: Partial<AddressFields>) => void;
  addressType: AddressType;
  onAddressTypeChange: (type: AddressType) => void;
  billingSameAsShipping: boolean;
  onBillingSameChange: (checked: boolean) => void;
  billingAddress: AddressFields;
  onBillingChange: (patch: Partial<AddressFields>) => void;
  errors?: ShippingErrors;
}

export function AddressSection({
  deliveryMethod,
  shippingAddress,
  onShippingChange,
  addressType,
  onAddressTypeChange,
  billingSameAsShipping,
  onBillingSameChange,
  billingAddress,
  onBillingChange,
  errors = {},
}: AddressSectionProps) {
  if (deliveryMethod === "pickup") {
    return (
      <CheckoutPanel icon={Store} title="Pickup Location">
        <div className="flex items-start gap-3 rounded-lg border-l-4 border-accent bg-bg-2 p-5 text-sm text-fg-muted">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <div>
            <p className="font-display text-lg font-bold text-fg">{PICKUP_LOCATION.name}</p>
            <p className="mt-1">{PICKUP_LOCATION.address}</p>
            <p className="mt-3">{PICKUP_LOCATION.note}</p>
          </div>
        </div>
      </CheckoutPanel>
    );
  }

  return (
    <>
      <CheckoutPanel icon={Home} title="Shipping Address">
        <AddressFieldGroup values={shippingAddress} onChange={onShippingChange} prefix="shipping" errors={errors} />
        <CheckoutField label="Address Type" className="mt-5 sm:w-60">
          <Select
            value={addressType}
            onValueChange={(v) => onAddressTypeChange(v as AddressType)}
            options={ADDRESS_TYPE_OPTIONS}
            isSearchable={false}
          />
        </CheckoutField>
      </CheckoutPanel>

      <CheckoutPanel icon={CreditCard} title="Billing Address">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-fg-muted">
          <Checkbox checked={billingSameAsShipping} onChange={(e) => onBillingSameChange(e.target.checked)} />
          Use same address for billing
        </label>

        {!billingSameAsShipping && (
          <div className="mt-5">
            <AddressFieldGroup values={billingAddress} onChange={onBillingChange} prefix="billing" errors={errors} />
          </div>
        )}
      </CheckoutPanel>
    </>
  );
}
