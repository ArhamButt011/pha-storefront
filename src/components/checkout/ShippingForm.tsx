import { ContactSection } from "./ContactSection";
import { DeliveryMethodSection } from "./DeliveryMethodSection";
import { AddressSection } from "./AddressSection";
import type { ShippingDetails } from "@/types/checkout";
import type { ShippingErrors } from "@/utils/checkoutValidation";

interface ShippingFormProps {
  values: ShippingDetails;
  onChange: (patch: Partial<ShippingDetails>) => void;
  pickupOnly?: boolean;
  errors?: ShippingErrors;
}

export function ShippingForm({ values, onChange, pickupOnly, errors }: ShippingFormProps) {
  return (
    <div className="space-y-6">
      <ContactSection
        fullName={values.fullName}
        email={values.email}
        phone={values.phone}
        marketingOptIn={values.marketingOptIn}
        onChange={onChange}
        errors={errors}
      />

      <DeliveryMethodSection
        value={values.deliveryMethod}
        onChange={(deliveryMethod) => onChange({ deliveryMethod })}
        pickupOnly={pickupOnly}
      />

      <AddressSection
        deliveryMethod={values.deliveryMethod}
        shippingAddress={values.shippingAddress}
        onShippingChange={(patch) => onChange({ shippingAddress: { ...values.shippingAddress, ...patch } })}
        addressType={values.addressType}
        onAddressTypeChange={(addressType) => onChange({ addressType })}
        billingSameAsShipping={values.billingSameAsShipping}
        onBillingSameChange={(billingSameAsShipping) => onChange({ billingSameAsShipping })}
        billingAddress={values.billingAddress}
        onBillingChange={(patch) => onChange({ billingAddress: { ...values.billingAddress, ...patch } })}
        errors={errors}
      />
    </div>
  );
}
