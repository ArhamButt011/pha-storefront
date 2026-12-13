import { Home, Building2 } from "lucide-react";
import { IconInput } from "@/components/ui/icon-input";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { CheckoutField } from "@/components/checkout/CheckoutField";
import { AU_STATES } from "@/constants/checkout";
import type { AddressFields } from "@/types/checkout";
import { checkoutFieldId, type AddressPrefix, type ShippingErrors } from "@/utils/checkoutValidation";

interface AddressFieldGroupProps {
  values: AddressFields;
  onChange: (patch: Partial<AddressFields>) => void;
  prefix: AddressPrefix;
  errors: ShippingErrors;
}

/** Street, suburb, state and postcode inputs for one address. */
export function AddressFieldGroup({
  values,
  onChange,
  prefix,
  errors,
}: AddressFieldGroupProps) {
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
