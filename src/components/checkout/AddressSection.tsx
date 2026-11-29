import { Home, Building2, CreditCard, Store, MapPin } from "lucide-react";
import { IconInput } from "@/components/ui/icon-input";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { CheckoutPanel } from "@/components/checkout/CheckoutPanel";
import { CheckoutField } from "@/components/checkout/CheckoutField";
import { ADDRESS_TYPE_OPTIONS, AU_STATES, PICKUP_LOCATION } from "@/constants/checkout";
import type { AddressFields, AddressType, DeliveryMethod } from "@/types/checkout";
import { checkoutFieldId, type AddressPrefix, type ShippingErrors } from "@/utils/checkoutValidation";

function AddressFieldGroup({
  values,
  onChange,
  prefix,
  errors,
}: {
  values: AddressFields;
  onChange: (patch: Partial<AddressFields>) => void;
  prefix: AddressPrefix;
  errors: ShippingErrors;
}) {
  const id = (field: keyof AddressFields) => checkoutFieldId(`${prefix}.${field}`);
  const err = (field: keyof AddressFields) => errors[`${prefix}.${field}`];
  const invalid = (field: keyof AddressFields) => ({
    id: id(field),
    "aria-invalid": err(field) ? true : undefined,
    "aria-describedby": err(field) ? `${id(field)}-error` : undefined,
  });

  return (
    <div className="space-y-5">
      <CheckoutField label="Street Address" htmlFor={id("address")} error={err("address")}>
        <IconInput
          {...invalid("address")}
          autoComplete={prefix === "shipping" ? "shipping street-address" : "billing street-address"}
          icon={Home}
          placeholder="12 Example Street"
          value={values.address}
          onChange={(e) => onChange({ address: e.target.value })}
        />
      </CheckoutField>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-[1fr_120px_120px]">
        <CheckoutField label="Suburb" htmlFor={id("suburb")} error={err("suburb")}>
          <IconInput
            {...invalid("suburb")}
            icon={Building2}
            placeholder="Melbourne"
            value={values.suburb}
            onChange={(e) => onChange({ suburb: e.target.value })}
          />
        </CheckoutField>
        <CheckoutField label="State" htmlFor={id("state")} error={err("state")}>
          <Select
            inputId={id("state")}
            invalid={!!err("state")}
            value={values.state}
            onValueChange={(v) => onChange({ state: v })}
            options={AU_STATES.map((s) => ({ value: s, label: s }))}
          />
        </CheckoutField>
        <CheckoutField label="Postcode" htmlFor={id("postcode")} error={err("postcode")}>
          <Input
            {...invalid("postcode")}
            inputMode="numeric"
            maxLength={4}
            placeholder="3000"
            value={values.postcode}
            onChange={(e) => onChange({ postcode: e.target.value })}
          />
        </CheckoutField>
      </div>
    </div>
  );
}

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
