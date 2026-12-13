import type { AddressFields, ShippingDetails } from "@/types/checkout";

export type AddressPrefix = "shipping" | "billing";
export type ShippingFieldKey = "fullName" | "email" | "phone" | `${AddressPrefix}.${keyof AddressFields}`;
export type ShippingErrors = Partial<Record<ShippingFieldKey, string>>;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Australian postcodes are exactly four digits.
const POSTCODE_PATTERN = /^\d{4}$/;
// Digits only, so spaces, brackets and a leading + are all fine.
const MIN_PHONE_DIGITS = 8;

/** DOM id for a checkout field, so the error summary can link to it. */
export const checkoutFieldId = (key: ShippingFieldKey) => `checkout-${key.replace(".", "-")}`;

function addressErrors(a: AddressFields, prefix: AddressPrefix): ShippingErrors {
  const errors: ShippingErrors = {};
  if (!a.address.trim()) errors[`${prefix}.address`] = "Enter a street address";
  if (!a.suburb.trim()) errors[`${prefix}.suburb`] = "Enter a suburb";
  if (!a.state.trim()) errors[`${prefix}.state`] = "Select a state";
  if (!POSTCODE_PATTERN.test(a.postcode.trim())) errors[`${prefix}.postcode`] = "Enter a 4-digit postcode";
  return errors;
}

/** Every problem with the shipping form, keyed by field. */
export function getShippingErrors(s: ShippingDetails): ShippingErrors {
  const errors: ShippingErrors = {};
  if (!s.fullName.trim()) errors.fullName = "Enter your full name";
  if (!EMAIL_PATTERN.test(s.email.trim())) errors.email = "Enter a valid email address";
  if (s.phone.replace(/\D/g, "").length < MIN_PHONE_DIGITS) errors.phone = "Enter a valid phone number";
  if (s.deliveryMethod === "pickup") return errors;
  Object.assign(errors, addressErrors(s.shippingAddress, "shipping"));
  if (!s.billingSameAsShipping) Object.assign(errors, addressErrors(s.billingAddress, "billing"));
  return errors;
}
